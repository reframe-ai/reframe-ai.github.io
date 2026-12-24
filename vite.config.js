import { programs } from './src/programs/catalog.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      // 홈, 만든 앱, 기관 교육 상세 페이지
      input: {
        main: page('./index.html'),
        apps: page('./apps/index.html'),
        ...Object.fromEntries(programs.map(({ slug }) => [slug, page(`./programs/${slug}/index.html`)])),
      },
    },
  },
})
