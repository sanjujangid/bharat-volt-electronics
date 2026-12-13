import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildJoinMessage, joinSubject, parseJoin } from './join.ts'

const valid = { name: ' Ravi Meena ', phone: '+91 98290 12345', city: ' Pune ', role: 'RO technician', skills: ['RO', 'Chimney', 'RO'], experience: '3–5', message: 'Have my own bike', website: '' }

test('parseJoin returns clean data for a valid application', () => {
  const r = parseJoin(valid)
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(r.data, { name: 'Ravi Meena', phone: '9829012345', city: 'Pune', role: 'RO technician', skills: ['RO', 'Chimney'], experience: '3–5', message: 'Have my own bike' })
})

test('parseJoin treats empty optional fields as not given', () => {
  const r = parseJoin({ ...valid, skills: [], experience: '', message: '' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(Object.keys(r.data).sort(), ['city', 'name', 'phone', 'role', 'skills'])
})

test('parseJoin requires a name, a mobile, a city and a role', () => {
  for (const k of ['name', 'phone', 'city', 'role']) {
    const r = parseJoin({ ...valid, [k]: '' })
    assert.equal(r.ok, false, k)
    if (r.ok) return
    assert.ok(r.errors?.[k], k)
  }
})

test('parseJoin rejects values outside the lists and overlong text', () => {
  assert.equal(parseJoin({ ...valid, role: 'Manager' }).ok, false)
  assert.equal(parseJoin({ ...valid, skills: ['Plumbing'] }).ok, false)
  assert.equal(parseJoin({ ...valid, skills: Array(7).fill('RO') }).ok, false)
  assert.equal(parseJoin({ ...valid, experience: '10+' }).ok, false)
  assert.equal(parseJoin({ ...valid, city: 'x'.repeat(61) }).ok, false)
  assert.equal(parseJoin({ ...valid, message: 'x'.repeat(501) }).ok, false)
})

test('parseJoin flags a filled honeypot and drops unknown fields', () => {
  const spam = parseJoin({ ...valid, website: 'http://spam.example' })
  assert.equal(spam.ok, false)
  if (spam.ok) return
  assert.equal(spam.spam, true)
  const r = parseJoin({ name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', isAdmin: true, to: 'x@y.z' })
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.deepEqual(r.data, { name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', skills: [] })
})

test('buildJoinMessage lists only what was given', () => {
  const r = parseJoin(valid)
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.equal(buildJoinMessage(r.data),
    'Hi Bharat Volt, I would like to work with you.\nName: Ravi Meena\nCity: Pune\nI am a: RO technician\nSkills: RO, Chimney\nExperience: 3–5 years\nHave my own bike')
  assert.equal(buildJoinMessage({ name: 'Ravi', phone: '9829012345', city: 'Pune', role: 'Freelancer', skills: [], experience: 'Under 1' }),
    'Hi Bharat Volt, I would like to work with you.\nName: Ravi\nCity: Pune\nI am a: Freelancer\nExperience: under 1 year')
})

test('joinSubject names the role and city on one line', () => {
  assert.equal(joinSubject({ name: 'Ravi', phone: '9829012345', city: 'Navi\nMumbai', role: 'Service partner', skills: [] }),
    'Partner application: Service partner, Navi Mumbai')
})

test('a filled honeypot is spam even when other fields are junk, so bots learn nothing', () => {
  assert.deepEqual(parseJoin({ website: 'http://spam.example', role: 'Astronaut', skills: ['Flying'] }), { ok: false, spam: true })
})
