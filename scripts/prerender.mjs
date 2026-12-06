import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { notFoundPath, pageMeta, render, routes } from '../.prerender/server.js'

const index = await readFile('dist/index.html', 'utf8')
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

if (!index.includes('<!--page-meta-->') || !index.includes('<!--page-content-->')) {
  throw new Error('Vite output is missing the prerender markers')
}

for (const path of [...routes, notFoundPath]) {
  const is404 = path === notFoundPath
  const meta = pageMeta(path)
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)
  const canonical = escapeHtml(meta.canonical)
  const tags = [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + canonical + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Rohit Kumar · Data &amp; AI Portfolio">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta property="og:image" content="' + meta.image + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + (meta.imageAlt ? escapeHtml(meta.imageAlt) : title) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(is404 ? ['<meta name="robots" content="noindex">'] : []),
  ].join('\n    ')
  const file = is404 ? 'dist/404.html' : join('dist', path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, index.replace('<!--page-meta-->', () => tags).replace('<!--page-content-->', () => render(path)))
}

const host = pageMeta('/').canonical
await writeFile('dist/.nojekyll', '')
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + host + 'sitemap.xml\n')
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map((path) => '  <url><loc>' + pageMeta(path).canonical + '</loc></url>').join('\n') + '\n</urlset>\n')
console.log('Prerendered ' + routes.length + ' indexable routes and a 404 page.')

