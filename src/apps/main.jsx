import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import AppsPage from './AppsPage.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <AppsPage />
  </StrictMode>
)

// 배포본은 빌드 때 본문을 미리 그려 둔다(scripts/prerender.mjs) → 그 위에 동작만 입힌다.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
