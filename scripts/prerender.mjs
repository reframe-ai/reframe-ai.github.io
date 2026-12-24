// Render crawlable Korean content after vite build, using the same page keys as the client.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { pages } from './generate-pages.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const emptyRoot = /(<div id="root"(?: data-(?:program|page)="[a-z-]+")?>)\s*<\/div>/
const vite = await createServer({
  root,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
})

try {
  for (const { path, component, props } of pages) {
    const mod = await vite.ssrLoadModule(component)
    const body = renderToString(createElement(StrictMode, null, createElement(mod.default, props)))
    const html = 'dist' + path + 'index.html'
    if (body.length < 1000) throw new Error(`${html}: 그려진 내용이 너무 짧습니다 (${body.length}자)`)

    const file = root + html
    const doc = await readFile(file, 'utf8')
    const attribute = props?.slug ? 'data-program' : 'data-page'
    if (props && !doc.includes(`${attribute}="${props.slug ?? props.page}"`)) {
      throw new Error(`${html}: 페이지 또는 과정 이름이 맞지 않습니다`)
    }
    if (!emptyRoot.test(doc)) throw new Error(`${html}: 빈 <div id="root"></div> 를 찾지 못했습니다`)
    await writeFile(file, doc.replace(emptyRoot, (_, rootTag) => `${rootTag}${body}</div>`))
    console.log(`prerender  ${html}  본문 ${(body.length / 1024).toFixed(1)} kB`)
  }
} finally {
  await vite.close()
}
