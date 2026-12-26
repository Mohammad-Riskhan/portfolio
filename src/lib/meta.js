import { profile } from '../data/profile.js'
import { getProject, projects } from '../data/projects.js'

export const projectPath = (slug) => `/projects/${slug}/`

/** Every URL that is prerendered and listed in the sitemap. */
export const routes = ['/', ...projects.map(({ slug }) => projectPath(slug))]

export function getMeta(pathname) {
  if (pathname === '/') {
    return {
      title: `${profile.name} | ${profile.role} | ${profile.focus}`,
      description:
        'Software engineering graduate in Colombo building support desk, point-of-sale, restaurant and payroll systems with Java, Spring Boot and React, deployed with CI/CD. Open to entry-level roles.',
      path: '/',
      index: true,
    }
  }

  const slug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
  const project = slug && getProject(slug)
  if (project) {
    return {
      title: `${project.name}: ${project.kind} | ${profile.name}`,
      description: project.description,
      path: projectPath(project.slug),
      index: true,
    }
  }

  return {
    title: `Page not found | ${profile.name}`,
    description: 'This page does not exist.',
    path: null,
    index: false,
  }
}
