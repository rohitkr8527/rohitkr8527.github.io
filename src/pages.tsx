import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, Boxes, BriefcaseBusiness, ChartNoAxesColumnIncreasing, Copy, Database, GitPullRequest, Mail } from 'lucide-react'
import { capabilities, education, experience, profile } from './profile'
import { additionalCaseStudies, categories, flagship, repoUrl, supporting, type Category, type Project, type SupportingProject } from './projects'
import { Action, ExternalLink, Eyebrow, Figure, Metrics, SocialLinks } from './ui'

const flagshipLabels = {
  'b2b-growth-funnel': 'Growth analytics',
  'vendor-performance': 'Procurement analytics',
  'ai-data-analyst': 'Analytics automation',
  'vehicle-insurance-interest': 'Predictive analytics',
} as const

const flagshipTones = ['blue', 'amber', 'teal', 'blue'] as const

function PortfolioHeading({ title, children }: { title: string; children: ReactNode }) {
  return <div className="portfolio-heading"><h2>{title}</h2><p>{children}</p></div>
}

export function Home() {
  return <div className="portfolio-home">
    <section className="portfolio-dark">
      <div className="portfolio-shell">
        <div className="portfolio-hero">
          <div>
            <h1>{profile.name}</h1>
            <div className="hero-copy">
              <p className="hero-discipline">{profile.targetRole}</p>
              <p className="hero-intro">{profile.summary}</p>
              <p className="hero-location">{profile.location} · {profile.relocation}</p>
              <div className="hero-actions">
                <Action href="#work" variant="primary">View case studies</Action><Action href={profile.resumePdf} variant="plain" download>Download resume</Action>
              </div>
            </div>
          </div>
          <div className="hero-portrait">
            <img src={profile.portrait} width="800" height="800" alt="" />
          </div>
        </div>
        <div className="portfolio-credentials">
          <p>Background</p>
          <ul className="credentials">
            <li><ExternalLink className="credential-with-logo" href={profile.kaggle}><img src="/kaggle-icon.png" width="24" height="24" alt="" /><span>Kaggle Expert <small>Code &amp; Datasets</small></span></ExternalLink></li>
            <li><ExternalLink className="credential-with-logo" href={education.url}><img src="/iitg-emblem.png" width="24" height="24" alt="" /><span>{education.school}<small>B.Tech · Class of 2026</small></span></ExternalLink></li>
            <li><a className="credential-with-logo" href="/experience/"><BriefcaseBusiness size={21} aria-hidden /><span>{experience.company}<small>{experience.dates}</small></span></a></li>
          </ul>
        </div>
      </div>
    </section>

    <section className="portfolio-section portfolio-shell" id="work">
      <PortfolioHeading title="Flagship case studies">Four projects across growth, procurement, analytics automation and customer propensity.</PortfolioHeading>
      <div className="portfolio-cases">
        {flagship.map((project, index) => {
          const label = flagshipLabels[project.slug as keyof typeof flagshipLabels]
          const media = project.media?.[0]
          return <CaseHighlight key={project.slug} project={project} label={label} tone={flagshipTones[index] ?? 'blue'} reverse={index % 2 === 1}>
            {media ? <Figure media={media} /> : project.metrics && <div className="case-metric-preview">
              <Eyebrow>CatBoost notebook evaluation</Eyebrow>
              <Metrics items={project.metrics} />
            </div>}
          </CaseHighlight>
        })}
      </div>
    </section>

    <section className="portfolio-section portfolio-shell" id="recent">
      <PortfolioHeading title="Supporting analytics &amp; ML">Projects in fraud risk, customer behavior and text classification.</PortfolioHeading>
      <div className="support-grid home-support">{supporting.map((project) => <SupportCard key={project.repo} project={project} />)}</div>
      <div className="recent-extra"><Action href="/work/" variant="plain">Explore all work</Action></div>
    </section>

    <section className="portfolio-section portfolio-dark" id="experience">
      <div className="portfolio-shell">
        <PortfolioHeading title="Skills &amp; experience">SQL and Power BI reporting, predictive modeling and automation. My internship at Maksasoft focused on multilingual speech AI.</PortfolioHeading>
        <div className="experience-links"><Action href="/experience/" variant="plain">My work at Maksasoft</Action><Action href="/about/" variant="plain">About me</Action></div>
        <CapabilityGrid />
      </div>
    </section>

    <ContactBlock embedded />
  </div>
}

function CaseHighlight({ project, label, tone, reverse = false, children }: {
  project: Project; label: string; tone: 'amber' | 'blue' | 'teal'; reverse?: boolean; children: ReactNode
}) {
  const href = '/work/' + project.slug + '/'
  return <article className={'case-highlight tone-' + tone + (reverse ? ' case-highlight-reverse' : '')}>
    <div className="case-highlight-copy">
      <p className="case-tag">{label}</p>
      <h3><a href={href}>{project.title}</a></h3>
      <p>{project.summary}</p>
      <strong className="preview-result">{project.result}</strong>
      <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      <Action href={href} variant="primary">View case study</Action>
    </div>
    <div className="case-highlight-media">{children}</div>
  </article>
}

function SupportCard({ project }: { project: SupportingProject }) {
  return <article className="support-card">
    <Eyebrow>{categories[project.categories[0]!]}</Eyebrow>
    <h3>{project.title}</h3><p>{project.summary}</p>
    <strong className="preview-result">{project.result}</strong>
    <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
    <Action href={repoUrl(project.repo)} variant="plain" external>Repository</Action>
  </article>
}

function ProjectRow({ project }: { project: Project }) {
  return <article className="project-row">
    <div><p className="eyebrow">{categories[project.categories[0]!]}</p><h3><a href={'/work/' + project.slug + '/'}>{project.title}</a></h3><p>{project.summary}</p>
    <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></div>
    <div className="row-result"><strong>{project.result}</strong><Action href={'/work/' + project.slug + '/'} variant="plain">Case study</Action></div>
  </article>
}

function activeFilter(): Category | 'all' {
  const value = new URLSearchParams(location.search).get('category')
  return value && Object.hasOwn(categories, value) ? value as Category : 'all'
}

export function Explorer() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  useEffect(() => {
    const sync = () => setFilter(activeFilter())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const matches = (project: { categories: Category[] }) => filter === 'all' || project.categories.includes(filter)
  const leading = flagship.filter(matches)
  const more = supporting.filter(matches)
  const appliedAi = additionalCaseStudies.filter(matches)
  const filters = [['all', 'All projects'], ...Object.entries(categories)] as const

  return <div className="shell page">
    <PageHeading label="Project explorer" title="Explore my work." description="Explore work in growth and procurement analytics, predictive modeling, and applied AI." />
    <div className="filters" role="group" aria-label="Filter by project category">
      {filters.map(([key, label]) => <a key={key} href={key === 'all' ? '/work/' : '/work/?category=' + key}
        aria-current={filter === key ? 'true' : undefined} onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
          event.preventDefault()
          if (filter === key) return
          history.pushState(null, '', event.currentTarget.href)
          setFilter(activeFilter())
        }}>{label}</a>)}
    </div>
    <p className="filter-count" aria-live="polite">{leading.length + more.length + appliedAi.length} projects</p>
    {leading.length > 0 && <section><h2 className="explorer-heading">Flagship case studies</h2>
      <div className="work-index">{leading.map((project) => <ProjectRow key={project.slug} project={project} />)}</div>
    </section>}
    {more.length > 0 && <section className="section"><h2 className="explorer-heading">Supporting analytics &amp; ML</h2><div className="support-grid">
      {more.map((project) => <SupportCard key={project.repo} project={project} />)}
    </div></section>}
    {appliedAi.length > 0 && <section className="section"><h2 className="explorer-heading">Selected applied AI</h2>
      <div className="work-index">{appliedAi.map((project) => <ProjectRow key={project.slug} project={project} />)}</div>
    </section>}
  </div>
}

export function PageHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="page-heading"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{description}</p></div>
}

function CapabilityGrid() {
  const icons = [Database, ChartNoAxesColumnIncreasing, GitPullRequest, Boxes]
  return <div className="capability-grid">{capabilities.map((item, index) => {
    const Icon = icons[index]!
    return <article key={item.title}><Icon size={22} aria-hidden /><h3>{item.title}</h3><p>{item.description}</p><span>{item.tools}</span>
      <Action href={item.href} variant="plain" external={item.href.startsWith('https://')}>See project</Action></article>
  })}</div>
}

function Background() {
  return <div className="background-items">
    <article><h3>{education.school}</h3><p>{education.degree} · {education.dates}</p></article>
    <article><h3>Published models &amp; public profiles</h3><p>I published the PrivacyGuard adapter on Hugging Face and hold Kaggle Expert status in Code and Datasets.</p>
      <div className="action-row"><Action href={profile.model} variant="plain" external>PrivacyGuard model card</Action><Action href={profile.huggingFace} variant="plain" external>Hugging Face</Action><Action href={profile.kaggle} variant="plain" external>Kaggle</Action><Action href={profile.github} variant="plain" external>GitHub</Action></div>
    </article>
  </div>
}

export function ExperiencePage() {
  return <div className="shell page">
    <PageHeading label="Experience" title="Multilingual speech AI at Maksasoft." description={experience.summary} />
    <section className="detail-panel"><Eyebrow>{experience.company}</Eyebrow><h2>{experience.role}</h2><p>{experience.dates} · {experience.location}</p>
      <ul className="experience-details">{experience.contributions.map(({ title, detail }) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ul>
    </section>
    <div className="action-row page-next"><Action href={profile.resumePdf} variant="primary" download>Download resume</Action><Action href="/work/" variant="plain">Explore project work</Action></div>
  </div>
}

export function About() {
  return <div className="shell page">
    <PageHeading label="About" title="I’m Rohit Kumar." description={`${profile.targetRole} based in ${profile.location}. ${profile.relocation}. ${profile.summary}`} />
    <section className="split-section about-grid"><h2>Education &amp; public work<span>.</span></h2><Background /></section>
    <section className="section about-research"><h2>From chemistry to machine learning</h2><p>My chemical science background informed a graph neural network project that predicts molecular energy gaps by learning a correction to a lower-cost simulation.</p><Action href={repoUrl('HOMO---LUMO-Gap-Prediction')} variant="plain" external>Read the molecular prediction project</Action></section>
    <ContactBlock embedded />
  </div>
}

export function Resume() {
  return <div className="shell page resume">
    <PageHeading label="Resume" title={profile.name} description={`${profile.targetRole} · ${profile.location} · ${profile.relocation}`} />
    <div className="resume-actions"><Action href={profile.resumePdf} variant="primary" download>Download resume PDF</Action><button className="action action-outline" onClick={() => window.print()}>Print</button></div>
    <ul className="resume-links" aria-label="Contact and profiles"><li><a href={'mailto:' + profile.email}>{profile.email}</a></li>{[profile.linkedin, profile.github, profile.kaggle].map((url) => <li key={url}><ExternalLink href={url}>{url.replace(/^https:\/\/(?:www\.)?/, '').replace(/\/$/, '')}</ExternalLink></li>)}</ul>
    <section><h2>Experience</h2><h3>{experience.role} · {experience.company}</h3><p>{experience.dates} · {experience.location}</p><ul>{experience.contributions.map(({ title, detail }) => <li key={title}>{detail}</li>)}</ul></section>
    <section><h2>Selected projects</h2>{flagship.map((item) => <article key={item.slug}><h3><a href={'/work/' + item.slug + '/'}>{item.title}</a></h3><p>{item.result}. {item.summary}</p></article>)}</section>
    <section><h2>Education &amp; credentials</h2><p>{education.school} · {education.degree} · {education.dates}</p><p>Kaggle Expert · Code and Datasets</p></section>
    <section><h2>Technical capabilities</h2>{capabilities.map((item) => <p key={item.title}><strong>{item.title}</strong> · {item.tools}</p>)}</section>
  </div>
}

export function ContactBlock({ embedded = false }: { embedded?: boolean }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  return <section className={(embedded ? '' : 'shell ') + 'contact-section'} id="contact">
    <div className="contact-panel"><div><Eyebrow>Contact</Eyebrow><h2>Let’s talk<span>.</span></h2><p>{profile.targetRole} · {profile.location} · {profile.relocation}</p></div>
      <div><div className="contact-actions"><a className="contact-email" href={'mailto:' + profile.email}><Mail size={20} aria-hidden />{profile.email}<ArrowUpRight size={17} aria-hidden /></a>
        <button className="action action-outline" onClick={async () => {
          try { await navigator.clipboard.writeText(profile.email); setCopyStatus('copied') }
          catch { setCopyStatus('error') }
        }}><Copy size={16} aria-hidden /> {copyStatus === 'copied' ? 'Copied' : 'Copy email'}</button></div>
        {copyStatus === 'error' && <p className="copy-feedback">Select the email address above to copy it manually.</p>}
        <span className="sr-only" role="status">{copyStatus === 'copied' ? 'Email address copied.' : copyStatus === 'error' ? 'Could not copy automatically.' : ''}</span><SocialLinks /></div>
    </div>
  </section>
}

export function ContactPage() {
  return <div className="shell page"><PageHeading label="Contact" title="Get in touch." description="Reach me by email or LinkedIn for roles, project questions and collaboration." />
    <ContactBlock embedded /></div>
}

