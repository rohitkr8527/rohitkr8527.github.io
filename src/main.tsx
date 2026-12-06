import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, caseProject, normalizePath, pageMeta } from './routes'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/raleway/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-700.css'
import './styles.css'

const path = document.querySelector<HTMLElement>("main[data-route]")?.dataset.route ?? normalizePath(location.pathname)
const CaseStudy = caseProject(path) ? (await import('./case-study')).default : undefined
const root = document.getElementById('root')!
const app = <App path={path} CaseStudy={CaseStudy} />
if (root.querySelector('main')) hydrateRoot(root, app)
else {
  document.title = pageMeta(path).title
  createRoot(root).render(app)
}

