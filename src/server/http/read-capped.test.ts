import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readCapped } from './read-capped.ts'

const post = (body: string, headers: Record<string, string> = {}) => new Request('http://x/api', { method: 'POST', body, headers })

test('a body within the cap is returned as text', async () => {
  assert.deepEqual(await readCapped(post('a'.repeat(4000)), 4000), { ok: true, raw: 'a'.repeat(4000) })
})

test('the cap counts bytes, not characters', async () => {
  // 1,400 Devanagari letters are 1,400 characters but 4,200 bytes
  assert.deepEqual(await readCapped(post('क'.repeat(1400)), 4000), { ok: false })
})

test('a declared Content-Length over the cap is refused before reading', async () => {
  assert.deepEqual(await readCapped(post('{}', { 'content-length': '99999' }), 4000), { ok: false })
})
