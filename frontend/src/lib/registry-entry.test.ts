import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(__dirname, '..', '..', '..')
const { icons } = JSON.parse(readFileSync(join(root, 'server.json'), 'utf8')) as {
  icons: { src: string }[]
}

describe('the entry of the official MCP registry', () => {
  it('carries an icon', () => {
    expect(icons.length).toBeGreaterThan(0)
  })

  it.each(icons.map(({ src }) => src))('%s is a file the site ships', (src) => {
    const { origin, pathname } = new URL(src)
    expect(origin).toBe('https://pokeragile.com')
    expect(existsSync(join(root, 'frontend', 'static', pathname))).toBe(true)
  })
})
