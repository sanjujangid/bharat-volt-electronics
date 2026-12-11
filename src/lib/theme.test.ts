import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runInNewContext } from 'node:vm'
import { nextPref, readPref, resolveTheme, themeScript } from './theme.ts'

test('resolveTheme: explicit choice wins, system follows the OS', () => {
  assert.equal(resolveTheme('light', true), 'light')
  assert.equal(resolveTheme('light', false), 'light')
  assert.equal(resolveTheme('dark', true), 'dark')
  assert.equal(resolveTheme('dark', false), 'dark')
  assert.equal(resolveTheme('system', true), 'dark')
  assert.equal(resolveTheme('system', false), 'light')
})

test('nextPref cycles system, light, dark', () => {
  assert.equal(nextPref('system'), 'light')
  assert.equal(nextPref('light'), 'dark')
  assert.equal(nextPref('dark'), 'system')
})

test('readPref falls back to system for anything unknown', () => {
  assert.equal(readPref(null), 'system')
  assert.equal(readPref(''), 'system')
  assert.equal(readPref('blue'), 'system')
  assert.equal(readPref('light'), 'light')
  assert.equal(readPref('dark'), 'dark')
  assert.equal(readPref('system'), 'system')
})

/** Runs themeScript against a fake browser; returns whether <html> ends up dark, and the media listener */
function run(stored: string | null, systemDark: boolean) {
  const classes = new Set<string>()
  let listener: (() => void) | undefined
  const mq = { get matches() { return systemDark }, addEventListener: (_: string, f: () => void) => { listener = f } }
  runInNewContext(themeScript, {
    localStorage: { getItem: () => stored },
    matchMedia: () => mq,
    document: { documentElement: { classList: { toggle: (c: string, on: boolean) => (on ? classes.add(c) : classes.delete(c)) } } },
  })
  return { dark: () => classes.has('dark'), flip: (d: boolean) => { systemDark = d; listener?.() } }
}

test('script: no stored choice follows the system', () => {
  assert.equal(run(null, true).dark(), true)
  assert.equal(run(null, false).dark(), false)
})

test('script: a stored choice beats the system', () => {
  assert.equal(run('light', true).dark(), false)
  assert.equal(run('dark', false).dark(), true)
})

test('script: on system, a live OS change flips the theme', () => {
  const r = run(null, false)
  r.flip(true)
  assert.equal(r.dark(), true)
})
