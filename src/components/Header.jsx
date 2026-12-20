import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { profile } from '../data/profile.js'
import { Icon } from './Icon.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'

const links = [
  { to: '/#projects', label: 'Projects' },
  { to: '/#how', label: 'How I build' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
]

export function Header() {
  const location = useLocation()
  // Remembering where the menu was opened closes it on navigation without an effect.
  const [openedAt, setOpenedAt] = useState(null)
  const open = openedAt === location.key
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenedAt(null)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link className="site-name" to="/">{profile.name}</Link>
        <nav aria-label="Main" className="site-nav" data-open={open} id="site-nav">
          <ul>
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link onClick={() => setOpenedAt(null)} to={to}>{label}</Link>
              </li>
            ))}
            <li>
              <a className="site-nav__cv" download href={profile.cv}>Download CV</a>
            </li>
          </ul>
        </nav>
        <ThemeToggle />
        <button
          aria-controls="site-nav"
          aria-expanded={open}
          aria-label="Menu"
          className="icon-button menu-button"
          onClick={() => setOpenedAt(open ? null : location.key)}
          ref={menuButton}
          type="button"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
