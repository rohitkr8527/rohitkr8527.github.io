import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pageMeta, routes } from '../.prerender/server.js'

assert.equal(new Set(routes).size, routes.length)
assert.equal(routes.filter((path) => path.startsWith('/work/') && path !== '/work/').length, 6)
for (const path of routes) {
  const html = await readFile(join('dist', path, 'index.html'), 'utf8')
  assert.match(html, /<main id="main" /)
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, path)
  assert.ok(html.includes('rel="canonical" href="' + pageMeta(path).canonical + '"'), path)
  await access(join('dist', new URL(pageMeta(path).image).pathname))
  for (const [, url] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]+)"/g)) {
    const assetPath = new URL(url, 'https://portfolio.invalid').pathname
    if (routes.includes(assetPath)) continue
    await access(join('dist', assetPath))
  }
}
await access('dist/404.html')
console.log('Verified route HTML, canonical URLs, sharing images and local links.')

