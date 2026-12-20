import { useState } from 'react'
import { profile } from '../data/profile.js'
import { ExternalLink } from './ExternalLink.jsx'
import { Icon } from './Icon.jsx'
import { SectionHeading } from './SectionHeading.jsx'

export function Contact() {
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email address copied')
    } catch {
      setMessage('Copying is blocked in this browser. Select the address instead.')
    }
  }

  return (
    <section aria-labelledby="contact-title" className="section wrap closing" id="contact">
      <SectionHeading id="contact-title" title="Contact">
        Hiring an intern or junior engineer? Email is the best way to reach me.
      </SectionHeading>
      <div className="contact">
        <div>
          <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="actions">
            <a className="button" href={`mailto:${profile.email}`}>Write an email</a>
            <button className="button button--quiet" onClick={copyEmail} type="button">Copy address</button>
            <span role="status">{message}</span>
          </div>
        </div>
        <ul className="contact__links">
          <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
          <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
          <li><a download href={profile.cv}>Download CV (PDF) <Icon name="download" size={18} /></a></li>
        </ul>
      </div>
    </section>
  )
}
