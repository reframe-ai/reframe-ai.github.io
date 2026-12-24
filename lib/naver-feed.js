import { SaxesParser } from 'saxes'
import { decodeHTML } from 'entities'

// Fixed public feeds only. Never forward visitor URLs, cookies or request headers.
const SOURCES = ['frameview-', 'reframe_edu']
const MAX_BYTES = 1024 * 1024
const KST = 9 * 60 * 60 * 1000
const FIELDS = new Set(['title', 'link', 'pubDate', 'description'])

function plainText(value, limit) {
  const clean = decodeHTML(value ?? '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
    .replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, ' ')
    .replace(/\b(?:0\d{1,2}[-. ]?\d{3,4}[-. ]?\d{4}|\d{6}-?[1-8]\d{6})\b/g, ' ')
    .replace(/\s+/g, ' ').trim()
  const chars = Array.from(clean)
  if (chars.length <= limit) return clean
  const short = chars.slice(0, limit - 1).join('')
  return (short.lastIndexOf(' ') > short.length * 0.75
    ? short.slice(0, short.lastIndexOf(' ')) : short).trimEnd() + '…'
}

function toPost(item, source) {
  const match = item.link?.trim().match(/^https:\/\/blog\.naver\.com\/([a-z0-9_-]+)\/(\d{1,20})\/?(?:[?#].*)?$/)
  const time = Date.parse(item.pubDate)
  const title = plainText(item.title, 120)
  if (match?.[1] !== source || !Number.isFinite(time) || !title) return null
  return {
    time,
    post: {
      source,
      title,
      url: `https://blog.naver.com/${source}/${match[2]}`,
      date: new Date(time + KST).toISOString().slice(0, 10),
      excerpt: plainText(item.description, 140),
    },
  }
}

async function readFeed(source, fetchFeed) {
  const response = await fetchFeed(`https://rss.blog.naver.com/${source}.xml`, {
    headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(5000),
    redirect: 'error',
    credentials: 'omit',
  })
  if (!response.ok || !response.body) throw new Error('RSS unavailable')

  // New Naver blogs return a valid, empty channel until the first publication.
  const parser = new SaxesParser()
  const entries = new Map()
  const path = []
  let channel = false
  let itemCount = 0
  let item
  let field

  parser.on('doctype', () => { throw new Error('Unexpected DTD') })
  parser.on('opentag', ({ name }) => {
    path.push(name)
    if (path.length === 2 && path[0] === 'rss' && name === 'channel') channel = true
    if (path.length === 3 && channel && path[1] === 'channel' && name === 'item') {
      item = {}
      itemCount++
    } else if (path.length === 4 && item && FIELDS.has(name)) {
      field = name
      item[field] = ''
    }
  })
  const append = text => { if (field) item[field] += text }
  parser.on('text', append)
  parser.on('cdata', append)
  parser.on('closetag', () => {
    if (path.length === 4) field = undefined
    if (path.length === 3 && item) {
      const entry = toPost(item, source)
      if (entry) entries.set(entry.post.url, entry)
      item = undefined
    }
    path.pop()
  })

  const decoder = new TextDecoder('utf-8', { fatal: true })
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.byteLength
    if (size > MAX_BYTES) throw new Error('Oversized RSS')
    parser.write(decoder.decode(chunk, { stream: true }))
  }
  parser.write(decoder.decode()).close()
  if (!channel || (itemCount && !entries.size)) throw new Error('Invalid RSS')
  return [...entries.values()].sort((a, b) => b.time - a.time).slice(0, 50)
}

// Server-only. An outage in one feed must not hide the other blog.
export async function getFieldNotes(fetchFeed = globalThis.fetch) {
  const results = await Promise.allSettled(SOURCES.map(source => readFeed(source, fetchFeed)))
  const sources = {}
  const entries = []
  results.forEach((result, i) => {
    const source = SOURCES[i]
    if (result.status === 'rejected') {
      sources[source] = 'error'
      console.warn(`[field-notes] RSS unavailable: ${source}`)
    } else {
      sources[source] = result.value.length ? 'ok' : 'empty'
      entries.push(...result.value)
    }
  })
  return { posts: entries.sort((a, b) => b.time - a.time).map(entry => entry.post), sources }
}
