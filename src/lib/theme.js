const KEY = 'theme'
const COLORS = { light: '#eceef3', dark: '#121219' }

export const currentTheme = () => document.documentElement.dataset.theme ?? 'light'

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme])
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Storage can be blocked. The theme still applies to this page view.
  }
}
