import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { pages } from './scripts/generate-pages.mjs'
import fieldNotes from './api/field-notes.js'

// Local Vite has no Vercel runtime. Use the same web handler in dev and preview.
function localFieldNotes(server) {
  server.middlewares.use(async (req, res, next) => {
    if (req.url.split('?')[0] !== '/api/field-notes') return next()
    try {
      const request = new Request('http://localhost/api/field-notes', { method: req.method })
      const response = await fieldNotes.fetch(request)
      res.statusCode = response.status
      response.headers.forEach((value, key) => res.setHeader(key, value))
      res.end(await response.text())
    } catch (error) {
      next(error)
    }
  })
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'local-field-notes', configureServer: localFieldNotes, configurePreviewServer: localFieldNotes },
  ],
  base: '/',
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map(({ key, path }) => [
        key, fileURLToPath(new URL('.' + path + 'index.html', import.meta.url)),
      ])),
    },
  },
})
