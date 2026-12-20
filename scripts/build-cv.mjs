// Prints cv/cv.html to public/Mohammad_Riskhan_CV.pdf with an installed Chrome or Edge.
// Usage: npm run cv   (set BROWSER_PATH if the browser is somewhere else)
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
].find((candidate) => candidate && existsSync(candidate))
if (!browser) throw new Error('Chrome or Edge not found. Set BROWSER_PATH.')

execFileSync(browser, [
  '--headless',
  '--disable-gpu',
  '--allow-file-access-from-files',
  '--no-pdf-header-footer',
  `--print-to-pdf=${path.resolve('public/Mohammad_Riskhan_CV.pdf')}`,
  pathToFileURL(path.resolve('cv/cv.html')).href,
], { stdio: 'ignore' })
console.log('Wrote public/Mohammad_Riskhan_CV.pdf')
