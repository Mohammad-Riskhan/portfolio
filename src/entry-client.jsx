import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App.jsx'
import './styles/index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </StrictMode>
)

/**
 * A host with a single-page fallback may answer any URL with the home page's HTML.
 * Hydrate only when the prerendered page matches the URL, otherwise render from scratch.
 */
const normalise = (path) => path.replace(/\/+$/, '') || '/'
if (root.dataset.path && normalise(root.dataset.path) === normalise(window.location.pathname)) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
