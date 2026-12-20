import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App.jsx'

export { profile } from './data/profile.js'
export { getMeta, routes } from './lib/meta.js'

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}><App /></StaticRouter>
    </StrictMode>,
  )
