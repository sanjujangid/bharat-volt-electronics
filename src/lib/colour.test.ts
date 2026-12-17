import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { contrast, parseOklch, readTokens } from './colour.ts'

const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8')

test('contrast matches known WCAG values', () => {
  assert.ok(Math.abs(contrast('oklch(1 0 0)', 'oklch(0 0 0)') - 21) < 0.05)
  assert.equal(contrast('oklch(1 0 0)', 'oklch(1 0 0)'), 1)
})

test('parseOklch reads lightness, chroma, hue and alpha', () => {
  assert.deepEqual(parseOklch('oklch(0.62 0.15 45 / 0.4)'), { l: 0.62, c: 0.15, h: 45, a: 0.4 })
  assert.deepEqual(parseOklch('oklch(0.5 0.1 200)'), { l: 0.5, c: 0.1, h: 200, a: 1 })
})

const PAIRS: [string, string, number][] = [
  ['foreground', 'background', 7], ['foreground', 'card', 7],
  ['soft-foreground', 'background', 4.5], ['soft-foreground', 'card', 4.5],
  ['muted-foreground', 'background', 4.5], ['muted-foreground', 'card', 4.5], ['muted-foreground', 'secondary', 4.5],
  ['primary-foreground', 'primary', 4.5], ['primary-foreground', 'primary-hover', 4.5],
  ['copper', 'background', 4.5], ['copper', 'card', 4.5],
  ['copper-light', 'ink', 4.5], ['destructive', 'background', 4.5], ['destructive', 'card', 4.5],
  ['ring', 'background', 3], ['input', 'background', 3], ['input', 'card', 3],
]

for (const block of [':root', '.dark'] as const) {
  const t = readTokens(css, block)

  test(`${block}: every token is OKLCH, no hex or rgb left`, () => {
    assert.ok(Object.keys(t).length > 20)
    for (const [k, v] of Object.entries(t)) {
      assert.doesNotMatch(v, /#[0-9a-f]{3,8}\b|rgba?\(/i, `--${k}: ${v}`)
    }
  })

  for (const [fg, bg, min] of PAIRS) {
    test(`${block}: ${fg} on ${bg} is at least ${min}:1`, () => {
      const r = contrast(t[fg], t[bg])
      assert.ok(r >= min, `${r.toFixed(2)}:1 (${t[fg]} on ${t[bg]})`)
    })
  }

  test(`${block}: white text on the ink band is at least 7:1`, () => {
    assert.ok(contrast('oklch(1 0 0)', t.ink) >= 7)
  })
}
