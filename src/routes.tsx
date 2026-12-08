import type { ComponentType } from 'react'
import { About, ContactPage, ExperiencePage, Explorer, Home, PageHeading, Resume } from './pages'
import { flagship, type Project } from './projects'
import { Action, Footer, Header } from './ui'

const site = 'https://rohitkr8527.github.io'
const top = {
  '/': { page: Home, title: 'Rohit Kumar · Applied AI / ML Engineer', description: 'Rohit Kumar builds and benchmarks applied AI and machine learning systems. Based in Faridabad, India, and open to relocation anywhere.' },
  '/work/': { page: Explorer, title: 'Project Explorer · Rohit Kumar', description: 'Explore applied AI, machine learning, business analytics and MLOps projects by Rohit Kumar.' },
  '/experience/': { page: ExperiencePage, title: 'Professional Experience · Rohit Kumar', description: 'Rohit Kumar’s AI engineering internship at Maksasoft, building a streaming voice assistant for 12 languages with FastAPI, Maya 2 Native and Modal.' },
  '/about/': { page: About, title: 'About · Rohit Kumar', description: 'Rohit Kumar’s background, IIT Guwahati education, Kaggle credentials and technical capabilities.' },
  '/resume/': { page: Resume, title: 'Resume · Rohit Kumar', description: 'Rohit Kumar’s experience, applied AI and analytics projects, technical capabilities and education.' },
  '/contact/': { page: ContactPage, title: 'Contact · Rohit Kumar', description: 'Contact Rohit Kumar by email or LinkedIn about applied AI, data and analytics opportunities.' },
} satisfies Record<string, { page: ComponentType; title: string; description: string }>

type TopPath = keyof typeof top
const topRoute = (path: string) => Object.hasOwn(top, path) ? top[path as TopPath] : undefined

export function normalizePath(path: string) {
  return path.replace(/index\.html$/, '').replace(/\/?$/, '/')
}

export function caseProject(path: string) {
  return flagship.find((project) => '/work/' + project.slug + '/' === path)
}

export const routes = [...Object.keys(top), ...flagship.map((item) => '/work/' + item.slug + '/')]
export const notFoundPath = '/404.html/'

export function pageMeta(path: string) {
  const project = caseProject(path)
  const page = topRoute(path)
  return {
    title: page?.title ?? (project ? project.title + ' · Rohit Kumar' : 'Page unavailable · Rohit Kumar'),
    description: page?.description ?? project?.summary ?? 'Find portfolio projects and contact information for Rohit Kumar.',
    canonical: site + (path === notFoundPath ? '/404.html' : path),
    image: site + '/social/' + (project?.slug ?? (path === '/' ? 'homepage' : 'portfolio')) + '.png',
    imageAlt: path === '/' ? 'Rohit Kumar’s portfolio homepage with his portrait and credentials' : undefined,
  }
}

function NotFound() {
  return <div className="shell page">
    <PageHeading label="404" title="Page unavailable." description="Find the current case studies in the project explorer." />
    <Action href="/work/" variant="primary">Explore projects</Action>
  </div>
}

export function App({ path, CaseStudy }: { path: string; CaseStudy?: ComponentType<{ project: Project }> }) {
  const project = caseProject(path)
  const Page = topRoute(path)?.page ?? NotFound
  return <><Header path={path} /><main id="main" tabIndex={-1} data-route={path}>{project && CaseStudy ? <CaseStudy project={project} /> : <Page />}</main><Footer /></>
}

