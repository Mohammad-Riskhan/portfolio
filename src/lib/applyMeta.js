import { profile } from '../data/profile.js'

const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value)

/** Keeps the document head in step during client-side navigation. */
export function applyMeta({ title, description, path, index }) {
  const url = profile.siteUrl + (path ?? '/')
  document.title = title
  set('meta[name="description"]', 'content', description)
  set('meta[name="robots"]', 'content', index ? 'index, follow' : 'noindex')
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', url)
}
