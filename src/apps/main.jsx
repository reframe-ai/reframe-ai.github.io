import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import AppsPage from './AppsPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppsPage />
  </StrictMode>,
)
