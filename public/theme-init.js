// Runs before first paint so the page never flashes the wrong theme.
// Kept as a separate file so a strict Content-Security-Policy needs no inline scripts.
;(function () {
  var saved
  try {
    saved = localStorage.getItem('theme')
  } catch {
    // Storage can be blocked. Fall back to the system preference.
  }
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', dark ? '#121219' : '#eceef3')
})()
