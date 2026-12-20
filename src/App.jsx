import { Route, Routes } from 'react-router'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { RouteEffects } from './components/RouteEffects.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { ProjectPage } from './pages/ProjectPage.jsx'

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteEffects />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<ProjectPage />} path="/projects/:slug" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
