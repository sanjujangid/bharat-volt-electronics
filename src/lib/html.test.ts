import { test } from 'node:test'
import assert from 'node:assert/strict'
import { escapeHtml } from './html.ts'

test('escapeHtml neutralises markup', () => {
  assert.equal(escapeHtml(`<img src=x onerror="a">&'`), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;')
})

