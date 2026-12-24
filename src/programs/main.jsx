import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import ProgramPage from './ProgramPage.jsx'

const root = document.getElementById('root')
const app = <StrictMode><ProgramPage slug={root.dataset.program} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
