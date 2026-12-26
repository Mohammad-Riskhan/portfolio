/**
 * Turns the client build into static HTML, one file per route, so search engines
 * and link previews see real content. Also writes 404.html and sitemap.xml.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.resolve('dist-server')
const { getMeta, profile, render, routes } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

/** Fails the build if the template changes and a placeholder is no longer found. */
function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

const setMeta = (html, name, value) =>
  replace(html, new RegExp(`<meta ${name} content="[^"]*"`), `<meta ${name} content="${escapeHtml(value)}"`)

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: `${profile.siteUrl}/`,
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ['Java', 'Spring Boot', 'React', 'TypeScript', 'MySQL', 'PostgreSQL', 'CI/CD'],
}

const font = (await readdir(path.join(dist, 'assets'))).find((file) => file.startsWith('archivo') && file.endsWith('.woff2'))
if (!font) throw new Error('Prerender: font file not found')

function page(route, { hydrate = true } = {}) {
  const { title, description, path: canonicalPath, index } = getMeta(route)
  const url = profile.siteUrl + (canonicalPath ?? '/')

  let html = replace(template, /<title>.*<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = setMeta(html, 'name="description"', description)
  html = setMeta(html, 'name="robots"', index ? 'index, follow' : 'noindex')
  html = setMeta(html, 'property="og:title"', title)
  html = setMeta(html, 'property="og:description"', description)
  html = setMeta(html, 'property="og:url"', url)
  html = replace(html, /<link rel="canonical"[^>]*>/, index ? `<link rel="canonical" href="${url}" />` : '')

  const head = [`<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`]
  if (route === '/') head.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`)
  html = replace(html, /<\/head>/, `  ${head.join('\n    ')}\n  </head>`)

  const marker = hydrate ? ` data-path="${route}"` : ''
  return replace(html, /<div id="root"><\/div>/, `<div id="root"${marker}>${render(route)}</div>`)
}

for (const route of routes) {
  const folder = path.join(dist, route)
  await mkdir(folder, { recursive: true })
  await writeFile(path.join(folder, 'index.html'), page(route))
}
await writeFile(path.join(dist, '404.html'), page('/404', { hydrate: false }))

const urls = routes.map((route) => `  <url><loc>${profile.siteUrl}${route}</loc></url>`).join('\n')
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await rm(serverDir, { recursive: true })
console.log(`Prerendered ${routes.length} routes, 404.html and sitemap.xml`)
