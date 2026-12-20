import { Icon } from './Icon.jsx'

export function ExternalLink({ href, children, className }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <Icon name="external" size={15} />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}
