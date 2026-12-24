import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/field-notes.js'
import { getFieldNotes } from '../lib/naver-feed.js'

const instructor = 'frameview-'
const institute = 'reframe_edu'
const feed = (body = '') => `<?xml version="1.0"?><rss version="2.0">
  <channel><title/><link/><description/><language/><generator/>${body}</channel></rss>`
const item = (source, id, date, title = 'AI 수업', body = '현장 기록') => `<item>
  <title><![CDATA[${title}]]></title>
  <link><![CDATA[https://blog.naver.com/${source}/${id}?fromRss=true&trackingCode=rss]]></link>
  <description><![CDATA[${body}]]></description><pubDate>${date}</pubDate>
</item>`
const first = item(instructor, 101, 'Wed, 23 Dec 2026 19:50:00 +0900')
const second = item(institute, 102, 'Wed, 23 Dec 2026 23:58:00 +0900')
const newest = item(instructor, 103, 'Wed, 23 Dec 2026 15:15:00 GMT')
const mockRSS = (a, b) => async (url, options) => {
  assert.equal(options.redirect, 'error')
  assert.equal(options.credentials, 'omit')
  assert.ok(options.signal instanceof AbortSignal)
  const response = {
    'https://rss.blog.naver.com/frameview-.xml': a,
    'https://rss.blog.naver.com/reframe_edu.xml': b,
  }[url]
  assert.ok(response)
  if (response instanceof Error) throw response
  return typeof response === 'string' ? new Response(response) : response
}

test('valid empty institute does not hide instructor posts, publication joins on next read', async () => {
  const initial = await getFieldNotes(mockRSS(feed(first), feed()))
  assert.deepEqual(initial.sources, { [instructor]: 'ok', [institute]: 'empty' })
  assert.deepEqual(initial.posts, [{
    source: instructor, url: 'https://blog.naver.com/frameview-/101',
    date: '2026-12-23', title: 'AI 수업', excerpt: '현장 기록',
  }])
  const next = await getFieldNotes(mockRSS(feed(first + newest + first), feed(second)))
  assert.deepEqual(next.sources, { [instructor]: 'ok', [institute]: 'ok' })
  assert.deepEqual(next.posts.map(p => p.url.split('/').pop()), ['103', '102', '101'])
  assert.equal(next.posts[0].date, '2026-12-24')
  const removed = await getFieldNotes(mockRSS(feed(first), feed()))
  assert.deepEqual(removed.posts, initial.posts)
})

test('only canonical URLs from each source, plain text, no image or tracking payload', async () => {
  const post = item(instructor, 233, '2026-12-05T10:30:00Z', '안내 &amp; 소식',
    '수업 <img src="https://example.org/photo.png" /> <script>alert(1)</script>010-1234-5678 hello@example.com &lt;b&gt;기록&lt;/b&gt;')
  const bad = [
    post.replace('blog.naver.com/', 'blog.naver.com.example.org/'),
    post.replace('/frameview-/', '/other/'),
    post.replace('233?', '../123?'),
    post.replace('233?', 'a23?'),
    post.replace('2026-12-05T10:30:00Z', 'invalid'),
  ].join('')
  const result = await getFieldNotes(mockRSS(feed(post + bad), feed()))
  assert.equal(result.posts.length, 1)
  assert.equal(result.posts[0].title, '안내 & 소식')
  assert.equal(result.posts[0].excerpt, '수업 기록')
  assert.equal(result.posts[0].url, 'https://blog.naver.com/frameview-/233')
  assert.equal(JSON.stringify(result).includes('example'), false)
})

test('each source has a separate 50-post limit and lengths stay bounded', async () => {
  const list = source => feed(Array.from({ length: 52 }, (_, i) =>
    item(source, 200 + i, new Date(1710000000000 + i * 10000).toISOString(), '수업'.repeat(90), '🎨'.repeat(250))).join(''))
  const { posts } = await getFieldNotes(mockRSS(list(instructor), list(institute)))
  assert.equal(posts.length, 100)
  for (const source of [instructor, institute]) {
    const filtered = posts.filter(p => p.source === source)
    assert.equal(filtered.length, 50)
    assert.equal(filtered[0].url, `https://blog.naver.com/${source}/251`)
    assert.ok(filtered.every(p => p.title.length <= 120 && Array.from(p.excerpt).length <= 140))
  }
})

test('malformed XML, DTD, transport errors and oversized feeds are isolated', async t => {
  t.mock.method(console, 'warn', () => {})
  for (const failure of [
    new Error('network down'), new Response(null, { status: 503 }),
    '<rss><channel>', '<html><body>Unavailable</body></html>',
    '<!DOCTYPE rss><rss><channel/></rss>',
    feed('<item><title>incomplete</title></item>'), feed('x'.repeat(1024 * 1024)),
  ]) {
    const result = await getFieldNotes(mockRSS(failure, feed(second)))
    assert.deepEqual(result.sources, { [instructor]: 'error', [institute]: 'ok' })
    assert.equal(result.posts[0].source, institute)
  }
})

test('HTTP endpoint ignores arbitrary source parameters, only caches public GET/HEAD responses', async t => {
  t.mock.method(console, 'warn', () => {})
  const fetchMock = t.mock.method(globalThis, 'fetch', mockRSS(feed(first), feed()))
  const invoke = method => handler.fetch(new Request('https://ai.re-frame.kr/api/field-notes?url=http://example.com', { method }))
  assert.equal((await invoke('POST')).status, 405)
  assert.equal(fetchMock.mock.callCount(), 0)
  const ok = await invoke('GET')
  assert.equal(ok.status, 200)
  assert.match(ok.headers.get('Cache-Control'), /s-maxage=300/)
  assert.equal((await ok.json()).posts.length, 1)
  assert.equal(await (await invoke('HEAD')).text(), '')
  fetchMock.mock.mockImplementation(mockRSS(feed(first), new Error('timeout')))
  const partial = await invoke('GET')
  assert.equal(partial.status, 200)
  assert.match(partial.headers.get('Cache-Control'), /s-maxage=30$/)
  assert.equal((await partial.json()).sources[institute], 'error')
  fetchMock.mock.mockImplementation(mockRSS(new Error('timeout'), new Error('timeout')))
  const failed = await invoke('GET')
  assert.equal(failed.status, 503)
  assert.equal(failed.headers.get('Cache-Control'), 'no-store')
  assert.deepEqual((await failed.json()).posts, [])
})
