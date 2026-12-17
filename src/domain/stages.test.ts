import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GLASS_STATES, JOURNEY, STAGES, STAGE_GROUPS } from './stages.ts'

test('nine stages in order, each with a line on what it does', () => {
  assert.deepEqual(STAGES.map(s => s.name), ['Pre-filter', 'Sediment', 'Carbon', 'RO membrane', 'UV', 'UF', 'TDS adjuster', 'Copper', 'Alkaline and Zinc'])
  for (const s of STAGES) assert.ok(s.does.length > 10, s.name)
})

test('three jobs cover all nine stages, in order, once each', () => {
  assert.deepEqual(STAGE_GROUPS.map(g => g.title), ['Catches the dirt', 'Makes it safe', 'Gives back taste'])
  assert.deepEqual(STAGE_GROUPS.flatMap(g => g.stages), STAGES.map(s => s.name))
  assert.equal(STAGE_GROUPS[0].line, 'Sand, rust, silt, chlorine and bad smell.')
  assert.equal(STAGE_GROUPS[1].line, 'Dissolved salts, heavy metals, bacteria and viruses.')
  assert.equal(STAGE_GROUPS[2].line, 'The right minerals, a trace of copper and a softer taste.')
})

test('five stops, from tap water to tested water', () => {
  assert.deepEqual(JOURNEY.map(s => [s.n, s.title]), [['00', 'Your tap water'], ['01', 'Catches the dirt'], ['02', 'Makes it safe'], ['03', 'Gives back taste'], ['04', 'Clean, tested water']])
  assert.deepEqual(JOURNEY.map(s => s.tds), [900, 900, 40, 110, 110])
  assert.deepEqual(JOURNEY.map(s => s.reading), ['TDS 900 ppm (example)', 'TDS still 900 ppm: dirt is not TDS', 'TDS 40 ppm', 'TDS 110 ppm', 'TDS 110 ppm, tested'])
  assert.deepEqual(JOURNEY.flatMap(s => s.chips), STAGES.map(s => s.name))
  assert.equal(JOURNEY[0].line, 'Borewell, tanker or municipal: it can look clear and still carry dirt, dissolved salts, chlorine and germs.')
  assert.equal(JOURNEY[4].line, 'Your technician tests the water in front of you before leaving.')
})

test('the glass clears stop by stop', () => {
  assert.deepEqual(GLASS_STATES, [
    { murky: 1, large: 1, dots: 1, sparkles: 0, check: 0 },
    { murky: 0.35, large: 0, dots: 0.6, sparkles: 0, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 0, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 1, check: 0 },
    { murky: 0, large: 0, dots: 0, sparkles: 1, check: 1 },
  ])
})
