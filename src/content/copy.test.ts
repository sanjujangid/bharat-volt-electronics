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

const TWO_CITY = ['Jaipur and Vasai-Virar', 'Jaipur · Vasai-Virar']
/** a title=, title:, description: or default: followed by its quoted string, across line breaks */
const META = /\b(title|description|default)\s*[:=]\s*\{?\s*(['"`])([\s\S]*?)\2/g

test('no title or description frames the business as two cities', () => {
  for (const [file, text] of sources()) for (const m of text.matchAll(META)) {
    for (const b of TWO_CITY) assert.ok(!m[3].includes(b), `${b} in ${file}: ${m[3]}`)
  }
})

test('no coverage claim the business cannot back', () => {
  for (const [file, text] of sources()) for (const r of [/anywhere in india/i, /pan-india/i, /all over india/i]) {
    assert.ok(!r.test(text), `${r} in ${file}`)
  }
})

/** Text the spec §1 table replaces */
const RETIRED = ['Our own technicians', 'From customers in Jaipur', 'homes we have fitted in Jaipur', 'every brand in Jaipur', 'at home in Jaipur', 'at Bharat Volt, Jaipur', 'customers in Jaipur say', 'for homes in Jaipur and Vasai-Virar', 'or visit us in Jhotwara', 'placeholder="Jhotwara, Jaipur"', 'Jaipur · Vasai-Virar · RO sale']

test('copy retired by the pan-India change is gone', () => {
  for (const [file, text] of sources()) for (const r of RETIRED) assert.ok(!text.includes(r), `${r} in ${file}`)
})

test('no coverage claim counts cities or technicians', () => {
  for (const [file, text] of sources()) for (const r of [/technicians in \d+ cities/i, /\b\d+\+? cities\b/i]) {
    assert.ok(!r.test(text), `${r} in ${file}`)
  }
})

test('the old plan prices are gone (now ₹499, ₹1,999 and ₹2,999)', () => {
  for (const [file, text] of sources()) for (const r of [/₹500(?![\d,])/, /₹2,000(?![\d,])/, /₹3,000(?![\d,])/]) {
    assert.ok(!r.test(text), `${r} in ${file}`)
  }
})
