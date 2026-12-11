/** Format and checksum checks for the business registrations shown on the site, so a typo never ships */

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const STATES: Record<string, { gst: string; udyam: string }> = {
  Rajasthan: { gst: '08', udyam: 'RJ' },
  Maharashtra: { gst: '27', udyam: 'MH' },
}

/** GSTIN: 2-digit state code, PAN, entity number, Z, and a base-36 check character */
export function isValidGstin(g: string): boolean {
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return false
  let sum = 0
  for (let i = 0; i < 14; i++) {
    const p = CHARS.indexOf(g[i]) * (i % 2 ? 2 : 1)
    sum += Math.floor(p / 36) + (p % 36)
  }
  return CHARS[(36 - (sum % 36)) % 36] === g[14]
}

export const isValidUdyam = (u: string): boolean => /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/.test(u)

export const gstState = (g: string): string | undefined => Object.keys(STATES).find(s => STATES[s].gst === g.slice(0, 2))

export const udyamState = (u: string): string | undefined => Object.keys(STATES).find(s => STATES[s].udyam === u.split('-')[1])
