import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { profile } from '../src/data/profile.js'
import { projectName, projects } from '../src/data/projects.js'
import { LEVELS, skillGroups } from '../src/data/skills.js'
import { getMeta, routes } from '../src/lib/meta.js'

describe('content', () => {
  it('backs every skill with a known project and level', () => {
    for (const skill of skillGroups.flatMap((group) => group.skills)) {
      expect(LEVELS, skill.name).toHaveProperty(skill.level)
      expect(skill.usedIn.length, skill.name).toBeGreaterThan(0)
      for (const slug of skill.usedIn) {
        expect(slug === 'portfolio' || projectName(slug), `${skill.name}: ${slug}`).toBeTruthy()
      }
    }
  })

  it('never lists built features or technologies for a project without code', () => {
    for (const project of projects.filter(({ repos }) => repos.length === 0)) {
      expect(project.features, project.name).toBeUndefined()
      expect(project.stack, project.name).toEqual([])
      expect(project.live, project.name).toBeUndefined()
    }
  })

  it('has both sizes of every screenshot, with alt text', () => {
    for (const shot of projects.flatMap((project) => project.shots)) {
      expect(shot.alt.length).toBeGreaterThan(20)
      for (const width of [720, 1440]) expect(existsSync(`public/shots/${shot.file}-${width}.webp`), shot.file).toBe(true)
    }
  })

  it('has every portrait size', () => {
    for (const width of [520, 880]) expect(existsSync(`public/portrait-${width}.webp`)).toBe(true)
  })

  it('links to a CV that exists', () => {
    expect(existsSync(`public${profile.cv}`)).toBe(true)
  })

  it('gives every route its own title and a useful description', () => {
    const metas = routes.map(getMeta)
    expect(new Set(metas.map(({ title }) => title)).size).toBe(routes.length)
    for (const { description } of metas) {
      expect(description.length).toBeGreaterThan(70)
      expect(description.length).toBeLessThanOrEqual(200)
    }
  })

  it('keeps unknown pages out of search results', () => {
    expect(getMeta('/projects/unknown/').index).toBe(false)
  })
})
