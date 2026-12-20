import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="not-found wrap">
      <h1>Page not found</h1>
      <p>The address may have a typo, or the page may have moved.</p>
      <p className="actions">
        <Link className="button" to="/">Go to the home page</Link>
        <Link className="text-link" to="/#projects">See my projects</Link>
      </p>
    </section>
  )
}
