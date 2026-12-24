import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import ProgramPage from './ProgramPage.jsx'
import TopicPage from './TopicPage.jsx'
import { topics } from './topics.js'
const root = document.getElementById('root')
const slug = root.dataset.program
const Page = topics.some(p=>p.slug===slug) ? TopicPage : ProgramPage
const app = <StrictMode><Page slug={slug} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
