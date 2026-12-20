import { Link, useParams } from 'react-router'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { Icon } from '../components/Icon.jsx'
import { Screenshot } from '../components/Screenshot.jsx'
import { StackList } from '../components/StackList.jsx'
import { Status } from '../components/Status.jsx'
import { getProject, projects } from '../data/projects.js'
import { projectPath } from '../lib/meta.js'
import { NotFoundPage } from './NotFoundPage.jsx'

function Section({ title, children }) {
  return (
    <section className="case__section">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

const TitledList = ({ items }) => (
  <div className="decisions">
    {items.map(({ title, body }) => (
      <div key={title}><h3>{title}</h3><p>{body}</p></div>
    ))}
  </div>
)

const PlainList = ({ items }) => (
  <ul className="plain-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
)

export function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFoundPage />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const [cover, ...gallery] = project.shots

  return (
    <article className="case wrap">
      <header className="case__header">
        <p><Link className="text-link back-link" to="/#projects"><Icon name="back" size={16} /> All projects</Link></p>
        <Status project={project} />
        <h1>{project.name}</h1>
        <p className="case__kind">{project.kind}</p>
        <p className="case__summary">{project.summary}</p>
        {(project.live || project.repos.length > 0) && (
          <ul className="actions">
            {project.live && <li><ExternalLink className="button" href={project.live.url}>{project.live.label}</ExternalLink></li>}
            {project.repos.map(({ url, label }) => (
              <li key={url}><ExternalLink className="button button--quiet" href={url}>{label}</ExternalLink></li>
            ))}
          </ul>
        )}
        {project.live && <p className="muted">{project.live.note}</p>}
      </header>

      {cover && (
        <figure className="case__cover">
          <Screenshot eager shot={cover} sizes="(min-width: 1180px) 1120px, 94vw" />
          <figcaption>{cover.caption}. Running locally with sample data.</figcaption>
        </figure>
      )}

      <Section title="The problem"><p>{project.problem}</p></Section>

      {project.roles && (
        <Section title="Who it is for">
          <TitledList items={project.roles.map(({ name, detail }) => ({ title: name, body: detail }))} />
        </Section>
      )}

      {project.features && (
        <Section title="What it does">
          <div className="features">
            {project.features.map(({ title, items }) => (
              <div key={title}><h3>{title}</h3><PlainList items={items} /></div>
            ))}
          </div>
        </Section>
      )}

      {project.planned && (
        <Section title="Planned, not built yet">
          <div className="planned-box"><PlainList items={project.planned} /></div>
        </Section>
      )}

      {project.architecture && (
        <Section title="How a request travels">
          <ol className="flow">
            {project.architecture.map(({ name, detail }) => (
              <li key={name}><h3>{name}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </Section>
      )}

      {project.decisions && <Section title="Decisions"><TitledList items={project.decisions} /></Section>}
      {project.questions && <Section title="Open questions"><TitledList items={project.questions} /></Section>}

      {gallery.length > 0 && (
        <div className="gallery">
          {gallery.map((shot) => (
            <figure key={shot.file}>
              <Screenshot shot={shot} sizes="(min-width: 960px) 550px, 94vw" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {project.testing && <Section title="Testing"><p>{project.testing}</p></Section>}
      {project.improvements && <Section title="What I would improve"><PlainList items={project.improvements} /></Section>}
      <Section title="Technologies">
        {project.stack.length > 0
          ? <StackList items={project.stack} />
          : <p>Not listed yet. I will add the stack when there is code to back it up.</p>}
      </Section>

      <p className="case__next">
        <Link className="button" to={projectPath(next.slug)}>Next project: {next.name}</Link>
      </p>
    </article>
  )
}
