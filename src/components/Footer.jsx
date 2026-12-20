import { profile } from '../data/profile.js'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__row">
        <p>{profile.name}, {profile.location}</p>
        <p>Portrait by {profile.portraitCredit}</p>
      </div>
    </footer>
  )
}
