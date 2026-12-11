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

