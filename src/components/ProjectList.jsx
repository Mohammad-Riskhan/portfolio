import { Link } from 'react-router'
import { projects, smallerProjects } from '../data/projects.js'
import { projectPath } from '../lib/meta.js'
import { ExternalLink } from './ExternalLink.jsx'
import { Screenshot } from './Screenshot.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { StackList } from './StackList.jsx'
import { Status } from './Status.jsx'

/** Every project uses this one layout, so visitors only have to learn it once. */
function ProjectCard({ project }) {
  const [shot] = project.shots
  return (
    <article className="project">
      <div className="project__visual" data-planned={!shot}>
        {shot
          ? <Screenshot shot={shot} sizes="(min-width: 960px) 560px, 88vw" />
          : (
            <div className="project__plan">
              <h4>Planned, not built yet</h4>
              <ul className="plain-list">{project.planned.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )}
      </div>
      <div className="project__text">
        <Status project={project} />
        <h3>{project.name}</h3>
        <p className="project__kind">{project.kind}</p>
        <p>{project.summary}</p>
        {project.stack.length > 0 && <StackList items={project.stack.slice(0, 5)} />}
        <p className="actions">
          <Link className="button" to={projectPath(project.slug)}>
            {shot ? 'View project' : 'View the plan'}<span className="visually-hidden">: {project.name}</span>
          </Link>
          {project.live && (
            <ExternalLink className="button button--quiet" href={project.live.url}>{project.live.label}</ExternalLink>
          )}
        </p>
      </div>
    </article>
  )
}

export function ProjectList() {
  return (
    <section aria-labelledby="projects-title" className="section wrap" id="projects">
      <SectionHeading id="projects-title" title="Projects">
        Business software, each labelled with how far along it is. Open one to see how it works.
      </SectionHeading>
      <div className="projects">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>

      <h3 className="smaller-title">Smaller projects</h3>
      <ul className="smaller">
        {smallerProjects.map((project) => (
          <li key={project.slug}>
            <h4>{project.name}</h4>
            <p>{project.detail}</p>
            <StackList items={project.stack} />
            {project.repo && (
              <p><ExternalLink className="text-link" href={project.repo}>Source code<span className="visually-hidden"> of {project.name}</span></ExternalLink></p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
