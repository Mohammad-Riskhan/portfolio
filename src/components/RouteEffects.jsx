import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { applyMeta } from '../lib/applyMeta.js'
import { getMeta } from '../lib/meta.js'

/** Handles what a full page load would do: scroll position, focus and document metadata. */
export function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    applyMeta(getMeta(pathname))
  }, [pathname])

  useEffect(() => {
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    if (changedPage) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])

  return null
}
