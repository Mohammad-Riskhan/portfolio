import { layers } from '../data/layers.js'
import { SectionHeading } from './SectionHeading.jsx'
import { Slab } from './Slab.jsx'

/** Pointing at an explanation lifts its block. That is decoration only, so it is done in CSS. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section wrap" id="how">
      <SectionHeading id="how-title" title="How I build">
        The apps I have built share the same three layers. OmniPOS is the example here.
      </SectionHeading>
      <div className="layers">
        <div aria-hidden="true" className="layers__view">
          <div className="layers__scene">
            {layers.map(({ name, tool, tone }) => <Slab detail={tool} key={name} name={name} tone={tone} />)}
          </div>
        </div>
        <ol className="layers__list">
          {layers.map(({ name, tool, purpose, example }) => (
            <li key={name}>
              <h3>{name} <span>{tool}</span></h3>
              <p><strong>{purpose}</strong> {example}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
