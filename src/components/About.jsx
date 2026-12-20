import { education } from '../data/profile.js'
import { SectionHeading } from './SectionHeading.jsx'

export function About() {
  return (
    <section aria-labelledby="about-title" className="section wrap" id="about">
      <SectionHeading id="about-title" title="About me">
        A software engineering graduate in Colombo who likes getting the details right.
      </SectionHeading>
      <div className="about">
        <div className="prose">
          <p>
            Most of what I build is business software, where a wrong total or a missing item is a real problem for
            someone at a till or on payday.
          </p>
          <p>
            That is why I care about the parts users never see: a sale that either completes or changes nothing, data
            that stays inside the right company, and old records that do not change when a price does.
          </p>
          <p>
            I work mainly in Java and Spring Boot with React on the front end, and I take projects from database design
            to the finished screen.
          </p>
        </div>
        <div className="education" id="education">
          <h3>Education</h3>
          <ol>
            {education.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p className="education__status">{item.status}</p>
                <p>{item.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
