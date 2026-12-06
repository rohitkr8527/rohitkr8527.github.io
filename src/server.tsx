import { renderToString } from 'react-dom/server'
import CaseStudy from './case-study'
import { App } from './routes'

export { notFoundPath, pageMeta, routes } from './routes'
export const render = (path: string) => renderToString(<App path={path} CaseStudy={CaseStudy} />)

