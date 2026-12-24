import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App page={root.dataset.page || 'home'} />
  </StrictMode>
)

// 배포본은 빌드 때 본문을 미리 그려 둔다(scripts/prerender.mjs) → 그 위에 동작만 입힌다.
// 개발 서버(npm run dev)는 빈 상태로 시작하므로 처음부터 그린다.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
