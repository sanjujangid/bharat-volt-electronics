import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** Claims and names from the dealer posters, and the retired product line, that must never reach the site */
const BANNED = ["World's No.1", 'AQUA HOUSE', 'Aquaneer', 'Aqua Royal Blue', 'BharatVolt RO']

function sources(): [string, string][] {
  return (readdirSync('src', { recursive: true }) as string[])
    .filter(f => /\.(ts|tsx)$/.test(f) && !f.endsWith('copy.test.ts'))
    .map(f => [f, readFileSync(join('src', f), 'utf8')])
}

test('banned strings never appear in src', () => {
  for (const [file, text] of sources()) for (const b of BANNED) assert.ok(!text.includes(b), `${b} in ${file}`)
})
