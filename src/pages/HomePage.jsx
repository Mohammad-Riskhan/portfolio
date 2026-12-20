import { About } from '../components/About.jsx'
import { Contact } from '../components/Contact.jsx'
import { HowItWorks } from '../components/HowItWorks.jsx'
import { PortraitStage } from '../components/PortraitStage.jsx'
import { ProjectList } from '../components/ProjectList.jsx'
import { Skills } from '../components/Skills.jsx'
import { profile } from '../data/profile.js'

export function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="hero wrap">
        <div className="hero__text">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__lead">
            I build point-of-sale, restaurant and payroll software with Java, Spring Boot and React.
          </p>
          <p className="actions">
            <a className="button" href="#projects">See my projects</a>
            <a className="button button--quiet" download href={profile.cv}>Download CV</a>
          </p>
          <dl className="facts">
            {profile.facts.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        <PortraitStage />
      </section>
      <ProjectList />
      <HowItWorks />
      <Skills />
      <About />
      <Contact />
    </>
  )
}
