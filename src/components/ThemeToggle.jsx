import { currentTheme, setTheme } from '../lib/theme.js'
import { Icon } from './Icon.jsx'

/**
 * Both icons are rendered and CSS shows the right one. The server cannot know the
 * visitor's theme, so choosing an icon in JavaScript would break hydration.
 */
export function ThemeToggle() {
  return (
    <button
      aria-label="Switch between light and dark theme"
      className="icon-button theme-toggle"
      onClick={() => setTheme(currentTheme() === 'dark' ? 'light' : 'dark')}
      type="button"
    >
      <span className="theme-toggle__moon"><Icon name="moon" /></span>
      <span className="theme-toggle__sun"><Icon name="sun" /></span>
    </button>
  )
}
