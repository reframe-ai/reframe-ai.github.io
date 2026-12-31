// This workflow publishes only address changes at reframe-ai.github.io.
// The live corporate site and its build stay on Vercel.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import assert from 'node:assert/strict'

const target = 'https://re-frame.kr'
const blog = 'https://blog.re-frame.kr'
const output = process.argv[2] || 'dist-pages'
const sitemap = readFileSync('public/company-sitemap.xml', 'utf8')
const routes = new Map()
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(url).pathname
  assert.equal(url, target + path)
  assert.match(path, /^\/[a-z0-9/.-]*$/)
  routes.set(path, url)
}
assert(routes.has('/') && routes.has('/company/') && routes.has('/privacy.html'))
routes.set('/about/', target + '/company/')
routes.set('/privacy/', target + '/privacy.html')
routes.set('/blog/', blog + '/')
routes.set('/reframe-blog/', blog + '/')
routes.set('/videos/', target + '/videos/')
for (const file of ['', 'session3.html', 'camera-lens-v2.html', 'camera-moves.html']) {
  const path = '/deokjin-ai-video/' + file
  routes.set(path, target + path)
}

function save(path, text) {
  const filename = join(output, path)
  mkdirSync(dirname(filename), { recursive: true })
  writeFileSync(filename, text)
}

function redirectPage(url, fallback = false) {
  const label = url.startsWith(blog + '/') ? '리프레임 공식 블로그' : '주식회사 리프레임 홈페이지'
  // Only paths can change. Never use input as the authority of the destination.
  const matchPath = fallback ? `
    const path = location.pathname.replace(/\\/index\\.html$/, '/')
    if (/^\\/(?:reframe-blog|blog)(?:\\/|$)/.test(path)) {
      dest.hostname = 'blog.re-frame.kr'
      dest.pathname = path.replace(/^\\/(?:reframe-blog|blog)\\/?/, '/')
    } else if (/^\\/about\\/?$/.test(path)) {
      dest.pathname = '/company/'
    } else if (/^\\/privacy\\/?$/.test(path)) {
      dest.pathname = '/privacy.html'
    } else if (path === '/sitemap.xml') {
      dest.pathname = '/company-sitemap.xml'
    } else {
      dest.pathname = path
    }` : ''
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${label}로 이동</title>
  ${fallback ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + url + '">'}
  <script>
    const dest = new URL('${url}')${matchPath}
    dest.search = location.search
    dest.hash = location.hash
    location.replace(dest.href)
  </script>
  <noscript><meta http-equiv="refresh" content="0;url=${url}"></noscript>
</head>
<body><p><a href="${url}">${label}로 이동하기</a></p></body>
</html>`
}
for (const [path, url] of routes) {
  save(path.endsWith('/') ? path + 'index.html' : path, redirectPage(url))
}
save('404.html', redirectPage(target + '/', true))
save('robots.txt', 'User-agent: *\nAllow: /\n')
save('.nojekyll', '')
console.log('GitHub Pages redirect pages:', routes.size)
