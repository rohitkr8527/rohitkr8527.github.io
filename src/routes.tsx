import type { ComponentType } from 'react'
import { About, ContactPage, ExperiencePage, Explorer, Home, PageHeading, Resume } from './pages'
import { caseStudies, type Project } from './projects'
import { profile } from './profile'
import { Action, Footer, Header } from './ui'

const site = 'https://rohitkr8527.github.io'
const top = {
  '/': { page: Home, title: 'Rohit Kumar · Data Analyst & Business Intelligence', description: profile.summary },
  '/work/': { page: Explorer, title: 'Projects · Rohit Kumar', description: 'Rohit Kumar’s projects in growth analytics, procurement, predictive modeling and applied AI.' },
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
  return caseStudies.find((project) => '/work/' + project.slug + '/' === path)
}

export const routes = [...Object.keys(top), ...caseStudies.map((item) => '/work/' + item.slug + '/')]
export const notFoundPath = '/404.html/'

export function pageMeta(path: string) {
  const project = caseProject(path)
  const page = topRoute(path)
  return {
    title: page?.title ?? (project ? project.title + ' · Rohit Kumar' : 'Page unavailable · Rohit Kumar'),
    description: page?.description ?? project?.summary ?? 'Find portfolio projects and contact information for Rohit Kumar.',
    canonical: site + (path === notFoundPath ? '/404.html' : path),
    image: site + '/social/' + (project?.slug ?? 'homepage') + '.png',
    imageAlt: project ? undefined : 'Rohit Kumar’s portfolio homepage with his portrait and credentials',
  }
}

function NotFound() {
  return <div className="shell page">
    <PageHeading title="Page not found" />
    <Action href="/work/" variant="primary">View projects</Action>
  </div>
}

export function App({ path, CaseStudy }: { path: string; CaseStudy?: ComponentType<{ project: Project }> }) {
  const project = caseProject(path)
  const Page = topRoute(path)?.page ?? NotFound
  return <><Header path={path} /><main id="main" tabIndex={-1} data-route={path}>{project && CaseStudy ? <CaseStudy project={project} /> : <Page />}</main><Footer /></>
}

