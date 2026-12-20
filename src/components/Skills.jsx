import { LEVELS, skillGroups } from '../data/skills.js'
import { SectionHeading } from './SectionHeading.jsx'

/** The roles repeat what the elements mean, because the phone layout turns the table into blocks. */
export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="section wrap" id="skills">
      <SectionHeading id="skills-title" title="Skills">
        Each one comes from a project on this site, sorted by how well I know it.
      </SectionHeading>
      <table className="skills" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Area</th>
            {Object.entries(LEVELS).map(([level, label]) => (
              <th key={level} role="columnheader" scope="col">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {skillGroups.map(({ title, skills }) => (
            <tr key={title} role="row">
              <th role="rowheader" scope="row">{title}</th>
              {Object.entries(LEVELS).map(([level, label]) => {
                const matching = skills.filter((skill) => skill.level === level)
                return (
                  <td data-empty={matching.length === 0} data-label={label} data-level={level} key={level} role="cell">
                    {matching.length > 0
                      ? <ul>{matching.map(({ name }) => <li key={name}>{name}</li>)}</ul>
                      : <span className="visually-hidden">None listed</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
