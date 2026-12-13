import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MENU, NAV, SITE_LINKS } from './nav.ts'

test('top bar: six links, Pricing in place of Guides', () => {
  assert.deepEqual(NAV.map(n => [n.name, n.href]), [['Products', '/products'], ['RO purifiers', '/ro'], ['Pricing', '/pricing'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact']])
})

test('the ☰ menu lists every page in the spec order', () => {
  assert.deepEqual(MENU.map(n => [n.name, n.href]), [['Home', '/'], ['Products', '/products'], ['RO purifiers', '/ro'], ['Pricing', '/pricing'], ['Services', '/services'], ['About', '/about'], ['Guides', '/blog'], ['Contact', '/contact'], ['Work with us', '/join']])
})

test('the footer Site column adds Guides, FAQ, stories and Work with us', () => {
  assert.deepEqual(SITE_LINKS.map(n => n.name), ['Products', 'RO purifiers', 'Pricing', 'Services', 'About', 'Contact', 'Guides', 'FAQ', 'Customer stories', 'Work with us'])
})
