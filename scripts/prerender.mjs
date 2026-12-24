// 빌드가 끝난 dist/*.html 의 빈 <div id="root"></div> 안에, 화면 내용을 미리 그려 넣는다.
// (정적 HTML 프리렌더링 — 검색 로봇이 자바스크립트를 돌리지 않아도 본문을 읽을 수 있게 함)
// `npm run build` 가 vite build 다음에 이 파일을 실행한다.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { programs } from '../src/programs/catalog.js'

const root = fileURLToPath(new URL('..', import.meta.url))

// 페이지를 늘리면 여기에도 한 줄 추가 (vite.config.js 의 input 과 짝)
const PAGES = [
  { component: '/src/App.jsx', html: 'dist/index.html' },
  { component: '/src/apps/AppsPage.jsx', html: 'dist/apps/index.html' },
  ...programs.map(({ slug }) => ({
    component: '/src/programs/ProgramPage.jsx',
    html: `dist/programs/${slug}/index.html`,
    props: { slug },
  })),
]

const EMPTY_ROOT = /(<div id="root"(?: data-program="[a-z-]+")?>)\s*<\/div>/

const vite = await createServer({
  root,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
})

try {
  for (const page of PAGES) {
    const mod = await vite.ssrLoadModule(page.component)
    const body = renderToString(createElement(StrictMode, null, createElement(mod.default, page.props)))
    if (body.length < 1000) throw new Error(`${page.component}: 그려진 내용이 너무 짧습니다 (${body.length}자)`)

    const file = root + page.html
    const doc = await readFile(file, 'utf8')
    if (page.props && !doc.includes(`data-program="${page.props.slug}"`)) throw new Error(`${page.html}: 과정 이름이 맞지 않습니다`)
    if (!EMPTY_ROOT.test(doc)) throw new Error(`${page.html}: 빈 <div id="root"></div> 를 찾지 못했습니다`)
    await writeFile(file, doc.replace(EMPTY_ROOT, (_, rootTag) => `${rootTag}${body}</div>`))
    console.log(`prerender  ${page.html}  본문 ${(body.length / 1024).toFixed(1)} kB`)
  }
} finally {
  await vite.close()
}
