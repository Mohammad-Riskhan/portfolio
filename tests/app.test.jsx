import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../src/App.jsx'
import { projects } from '../src/data/projects.js'
import { skillGroups } from '../src/data/skills.js'

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

describe('home page', () => {
  it('shows one main heading and every project', () => {
    open('/')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const { name } of projects) expect(screen.getByRole('heading', { level: 3, name })).toBeTruthy()
  })

  it('labels DeskPilot as unbuilt', () => {
    open('/')
    const card = screen.getByRole('heading', { level: 3, name: 'DeskPilot' }).closest('article')
    expect(within(card).getByText('In progress: design stage')).toBeTruthy()
    expect(within(card).getByText('Planned, not built yet')).toBeTruthy()
  })

  it('shows the portrait with a description', () => {
    open('/')
    expect(screen.getByRole('img', { name: /Portrait of Mohammad Riskhan/ })).toBeTruthy()
  })

  it('lists every skill under its own level', () => {
    open('/')
    const table = screen.getByRole('table')
    for (const { name, level } of skillGroups.flatMap((group) => group.skills)) {
      expect(within(table).getByText(name).closest('td').dataset.level, name).toBe(level)
    }
  })
})

describe('project pages', () => {
  it.each(projects.map(({ slug, name }) => [slug, name]))('renders %s', (slug, name) => {
    open(`/projects/${slug}/`)
    expect(screen.getByRole('heading', { level: 1, name })).toBeTruthy()
    expect(document.title.startsWith(name)).toBe(true)
  })

  it('shows the not found page for an unknown project', () => {
    open('/projects/unknown/')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy()
  })
})

describe('navigation', () => {
  it('moves focus to the new page', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('link', { name: 'View project: OmniPOS' }))
    expect(screen.getByRole('heading', { level: 1, name: 'OmniPOS' })).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole('main'))
  })

  it('closes the mobile menu with Escape and returns focus', async () => {
    const user = userEvent.setup()
    open('/')
    const button = screen.getByRole('button', { name: 'Menu' })
    await user.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
    await user.keyboard('{Escape}')
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)
  })

  it('remembers the chosen theme', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('button', { name: /dark theme/ }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('opens external links safely', () => {
    open('/projects/omnipos/')
    const links = document.querySelectorAll('a[target="_blank"]')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) expect(link.rel).toContain('noopener')
  })
})
