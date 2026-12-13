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
      // 페이지가 둘: 첫 화면(/)과 만든 앱(/apps/)
      input: {
        main: page('./index.html'),
        apps: page('./apps/index.html'),
      },
    },
  },
})
