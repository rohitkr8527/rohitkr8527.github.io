import { ArrowLeft, ArrowUpRight, Maximize2, X } from 'lucide-react'
import { useRef } from 'react'
import { AnalystReplay, GrowthEvidence, PrivacyEvidence, VendorEvidence, VideoEvidence } from './evidence'
import { categories, flagship, repoUrl, type Project } from './projects'
import { Action, ExternalLink, Eyebrow, Figure, Flow, Metrics } from './ui'

function Architecture({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <section className="case-module" id="architecture">
    <div className="case-module-heading"><h2>How it works.</h2><button className="action action-outline" onClick={() => dialog.current?.showModal()}><Maximize2 size={15} aria-hidden /> Enlarge diagram</button></div>
    <Flow steps={project.flow} />
    <dialog ref={dialog} className="media-dialog" aria-label={project.title + ' workflow'} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close()
    }}><div className="dialog-inner"><div className="dialog-top"><span>{project.title} workflow</span>
      <button className="icon-button" autoFocus aria-label="Close diagram" onClick={() => dialog.current?.close()}><X size={20} aria-hidden /></button></div>
      <div className="dialog-flow"><Flow steps={project.flow} /></div>
    </div></dialog>
  </section>
}

export default function CaseStudy({ project }: { project: Project }) {
  const { slug, media, metrics } = project
  const related = flagship.filter((item) => item.slug !== slug && item.categories.some((key) => project.categories.includes(key))).slice(0, 2)
  return <article className="shell page case-study">
    <a href="/work/" className="text-link breadcrumb"><ArrowLeft size={15} aria-hidden /> All projects</a>
    <div className={'case-heading tint-' + project.accent}>
      <Eyebrow>{categories[project.categories[0]!]}</Eyebrow><h1>{project.title}</h1><p>{project.summary}</p>
      <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="action-row"><Action href={repoUrl(project.repo)} variant="primary" external>GitHub repository</Action>
        {slug === 'ai-data-analyst' && <Action href="#replay">Recorded investigation</Action>}
        {slug === 'privacyguard' && <Action href={project.sources![0]!.url} external>Model card</Action>}
        {slug === 'privacyguard' && <Action href="#privacy-run">Model walkthrough</Action>}
        {slug === 'videorag' && <Action href="#video-replay">Benchmark replay</Action>}
        {slug === 'vehicle-insurance-interest' && <Action href="http://65.2.194.9/" external>Open HTTP demo</Action>}
      </div>
    </div>
    {metrics && <Metrics items={metrics} />}
    {slug === 'ai-data-analyst' && <><div className="standalone-figure"><Figure media={media![0]!} /></div><AnalystReplay /></>}
    {slug === 'b2b-growth-funnel' && <GrowthEvidence media={media!} />}
    {slug === 'privacyguard' && <PrivacyEvidence media={media!} />}
    {slug === 'videorag' && <VideoEvidence media={media![0]!} />}
    {slug === 'vendor-performance' && <VendorEvidence media={media!} />}
    <Architecture project={project} />
    <div className="case-prose">{project.sections.map(([title, paragraphs]) => <section key={title} className="case-text"><h2>{title}</h2>
      {paragraphs.map((item) => <p key={item}>{item}</p>)}</section>)}</div>
    {project.sources && <section className="case-module"><h2>Sources &amp; artifacts</h2><ul className="source-list">
      {project.sources.map((item) => <li key={item.url}><ExternalLink href={item.url}>{item.label}<ArrowUpRight size={16} aria-hidden /></ExternalLink></li>)}</ul></section>}
    {related.length > 0 && <section className="case-module"><h2>Related work</h2><div className="related">{related.map((item) =>
      <Action key={item.slug} href={'/work/' + item.slug + '/'}>{item.title}</Action>)}</div></section>}
  </article>
}

