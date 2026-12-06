import { useRef, type ReactNode } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Maximize2, Menu, Moon, Play, Sun, X } from 'lucide-react'
import type { Media, Metric } from './projects'
import type { ComponentProps } from 'react'
import { profile } from './profile'

export function ExternalLink(props: ComponentProps<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}

export function Action({ children, href, variant = 'outline', external = false, download = false }: {
  children: ReactNode; href: string; variant?: 'primary' | 'outline' | 'plain'; external?: boolean; download?: boolean
}) {
  const Link = external ? ExternalLink : 'a'
  return <Link className={'action action-' + variant} href={href} download={download || undefined}>
    {children}
    {external ? <ArrowUpRight size={16} aria-hidden /> : variant === 'primary'
      ? <img src="/chevron.svg" alt="" />
      : <ArrowRight size={16} aria-hidden />}
  </Link>
}

const navigation = [
  ['/work/', 'Work'], ['/experience/', 'Experience'], ['/about/', 'About'], ['/resume/', 'Resume'], ['/contact/', 'Contact'],
] as const

function NavLinks({ path }: { path: string }) {
  return <>{navigation.map(([url, label]) =>
    <a href={url} key={url} aria-current={path.startsWith(url) ? 'page' : undefined}>{label}</a>)}</>
}

function toggleTheme() {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('portfolio-theme', root.dataset.theme) } catch { /* The current page still updates. */ }
}

export function Header({ path }: { path: string }) {
  return <header className="site-header">
    <a className="skip" href="#main">Skip to content</a>
    <div className="shell header-inner">
      <a href="/" className="home-link" aria-current={path === '/' ? 'page' : undefined}>Home</a>
      <nav aria-label="Main navigation" className="desktop-nav"><NavLinks path={path} /></nav>
      <div className="header-tools">
        <ExternalLink className="header-social" href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={19} aria-hidden /></ExternalLink>
        <ExternalLink className="header-social" href={profile.github} aria-label="GitHub"><Github size={19} aria-hidden /></ExternalLink>
        <button className="icon-button theme-button" aria-label="Switch color theme" onClick={toggleTheme}>
          <Moon size={18} className="moon" aria-hidden /><Sun size={18} className="sun" aria-hidden />
        </button>
        <details className="mobile-nav">
          <summary className="icon-button" aria-label="Navigation menu"><Menu size={20} aria-hidden /></summary>
          <nav aria-label="Mobile navigation"><NavLinks path={path} /></nav>
        </details>
      </div>
    </div>
  </header>
}

export function SocialLinks() {
  return <div className="social-links">
    <ExternalLink href={profile.github}><Github size={16} aria-hidden /> GitHub</ExternalLink>
    <ExternalLink href={profile.linkedin}><Linkedin size={16} aria-hidden /> LinkedIn</ExternalLink>
  </div>
}

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <a className="brand" href="/"><span className="brand-mark" aria-hidden>RK</span><span>Rohit Kumar</span></a>
    <SocialLinks />
    <a href="/contact/">Contact <ArrowUpRight size={15} aria-hidden /></a>
  </div></footer>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

export function Metrics({ items }: { items: Metric[] }) {
  return <dl className="metrics">{items.map((item) => <div key={item.label}>
    <dt>{item.label}</dt><dd><strong>{item.value}</strong><span>{item.detail}</span></dd>
  </div>)}</dl>
}

export function Figure({ media, eager = false }: { media: Media; eager?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const src = '/projects/' + media.file
  const video = media.video
  const videoSrc = video ? '/projects/' + video.file : undefined
  return <figure className={'figure' + (video ? ' figure-video' : '')}>
    <a className="figure-trigger" href={videoSrc ?? src}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return
        event.preventDefault()
        dialog.current.showModal()
        if (videoSrc && player.current && !player.current.hasAttribute('src')) player.current.src = videoSrc
      }}>
      <img src={src} alt={media.alt} decoding="async" loading={eager ? 'eager' : 'lazy'} />
      <span className="figure-open">{video ? <Play size={18} aria-hidden /> : <Maximize2 size={17} aria-hidden />}
      <span>{video ? 'Watch walkthrough' : 'Enlarge preview'}</span></span>
    </a>
    <figcaption>{media.label}</figcaption>
    <dialog className="media-dialog" ref={dialog} aria-label={media.label} onClose={() => player.current?.pause()}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="dialog-inner">
        <div className="dialog-top"><span>{media.label}</span><button className="icon-button" autoFocus aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={21} aria-hidden /></button></div>
        {video
          ? <><video controls preload="none" playsInline poster={src} ref={player} aria-label={media.label} /><a className="text-link video-fallback" href={video.transcript} onClick={() => dialog.current?.close()}>Read the walkthrough <ArrowRight size={15} aria-hidden /></a></>
          : <img src={src} alt={media.alt} loading="lazy" decoding="async" />}
      </div>
    </dialog>
  </figure>
}

export function Flow({ steps }: { steps: [string, string][] }) {
  return <ol className="flow">{steps.map(([title, detail]) =>
    <li key={title}><span className="flow-arrow"><ArrowDownRight size={17} aria-hidden /></span><div><strong>{title}</strong><p>{detail}</p></div></li>)}</ol>
}

