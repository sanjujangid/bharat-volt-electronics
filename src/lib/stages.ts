/** The purification stages shown in "Inside the purifier" */

export const STAGES: { name: string; does: string }[] = [
  { name: 'Pre-filter', does: 'Catches sand, rust and visible dirt before anything else' },
  { name: 'Sediment', does: 'Traps fine silt and particles down to a few microns' },
  { name: 'Carbon', does: 'Absorbs chlorine, odour and bad taste' },
  { name: 'RO membrane', does: 'Removes dissolved salts, heavy metals and hardness' },
  { name: 'UV', does: 'Ultraviolet light stops bacteria and viruses from multiplying' },
  { name: 'UF', does: 'A hollow-fibre membrane holds back what UV leaves behind' },
  { name: 'TDS adjuster', does: 'Sets the mineral level to suit your source water' },
  { name: 'Copper', does: 'Adds the trace of copper people keep a copper pot for' },
  { name: 'Alkaline and Zinc', does: 'Lifts the pH and adds zinc for a softer, fuller taste' },
]

/** The nine stages grouped into the three jobs a buyer cares about, in stage order */
export const STAGE_GROUPS: { title: string; line: string; stages: string[] }[] = [
  { title: 'Catches the dirt', line: 'Sand, rust, silt, chlorine and bad smell.', stages: ['Pre-filter', 'Sediment', 'Carbon'] },
  { title: 'Makes it safe', line: 'Dissolved salts, heavy metals, bacteria and viruses.', stages: ['RO membrane', 'UV', 'UF'] },
  { title: 'Gives back taste', line: 'The right minerals, a trace of copper and a softer taste.', stages: ['TDS adjuster', 'Copper', 'Alkaline and Zinc'] },
]


const stop = (n: string, g: (typeof STAGE_GROUPS)[number], tds: number, reading: string) =>
  ({ n, title: g.title, line: g.line, chips: g.stages, tds, reading })

/** "Inside the purifier": the water's journey in five stops, with example TDS readings. Stops 01–03 are the three jobs. */
export const JOURNEY: { n: string; title: string; line: string; chips: string[]; tds: number; reading: string }[] = [
  { n: '00', title: 'Your tap water', line: 'Borewell, tanker or municipal: it can look clear and still carry dirt, dissolved salts, chlorine and germs.', chips: [], tds: 900, reading: 'TDS 900 ppm (example)' },
  stop('01', STAGE_GROUPS[0], 900, 'TDS still 900 ppm: dirt is not TDS'),
  stop('02', STAGE_GROUPS[1], 40, 'TDS 40 ppm'),
  stop('03', STAGE_GROUPS[2], 110, 'TDS 110 ppm'),
  { n: '04', title: 'Clean, tested water', line: 'Your technician tests the water in front of you before leaving.', chips: [], tds: 110, reading: 'TDS 110 ppm, tested' },
]

/** The glass at each stop: the opacity of each layer. Sparkles stay at 04, since the water keeps its minerals. */
export const GLASS_STATES: { murky: number; large: number; dots: number; sparkles: number; check: number }[] = [
  { murky: 1, large: 1, dots: 1, sparkles: 0, check: 0 },
  { murky: 0.35, large: 0, dots: 0.6, sparkles: 0, check: 0 },
  { murky: 0, large: 0, dots: 0, sparkles: 0, check: 0 },
  { murky: 0, large: 0, dots: 0, sparkles: 1, check: 0 },
  { murky: 0, large: 0, dots: 0, sparkles: 1, check: 1 },
]
