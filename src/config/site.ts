import { readPublicEnv } from './env.ts'

/**
 * Business details in one place. Values marked TODO are placeholders:
 * replace them before going live.
 */
export const site = {
  name: 'Bharat Volt',
  legalName: 'Bharat Volt Electronics',
  url: readPublicEnv().siteUrl,
  tagline: 'RO purifiers and Aerixa kitchen appliances, fitted and serviced at home',

  whatsapp: '919649455856',
  phone: '+91 96494 55856',
  // TODO: real public email
  email: 'hello@bharatvolt.com',

  /** Jaipur store */
  address: {
    line1: 'Shop No. 1, Nangal Puliya',
    line2: 'Opposite Vardhman Horizon, Jhotwara',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302039',
  },
  /** Vasai-Virar: sale and service, and the GST and Udyam registered office */
  branch: {
    line1: 'F-701, B Wing, Rashmi Classic',
    line2: 'New Link Road',
    city: 'Vasai Virar, Palghar',
    state: 'Maharashtra',
    pincode: '401209',
  },
  /** Where our technicians fit and service today. Every coverage sentence is built from this list. */
  coverage: ['Jaipur', 'Mumbai', 'Thane', 'Navi Mumbai', 'Vasai-Virar'],
  // TODO: confirm opening hours
  hours: [
    { days: 'Monday to Saturday', time: '10:00 am to 8:30 pm', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '20:30' },
    { days: 'Sunday', time: '11:00 am to 5:00 pm', dayOfWeek: ['Sunday'], opens: '11:00', closes: '17:00' },
  ],
  /** Public profile links (Google Business Profile, Instagram, YouTube…). Empty until they exist. */
  social: [] as string[],
} as const

/** "a, b and c". One item stands alone; an empty list gives ''. */
export const listJoin = (items: readonly string[]): string =>
  items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

/** "Jaipur, Mumbai, Thane, Navi Mumbai and Vasai-Virar" */
export const coverageList = listJoin(site.coverage)

type Place = { line1: string; line2: string; city: string; state: string; pincode: string }
const oneLine = (a: Place) => [a.line1, a.line2, `${a.city} ${a.pincode}`].join(', ')
const maps = (a: Place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${oneLine(a)}, ${a.state}`)}`

export const branchOneLine = oneLine(site.branch)
export const branchMapsUrl = maps(site.branch)

/**
 * Registrations shown as trust badges, each with the place it belongs to.
 * The GSTIN is the Maharashtra one; add the Rajasthan GSTIN for the Jaipur
 * store here when it is issued. The owner's legal name is never shown.
 */
export const registrations = [
  {
    kind: 'gst',
    label: 'GST registered',
    detail: `since April 2026, ${site.branch.state}`,
    number: '27DGGPJ6914M1ZX',
    location: site.branch,
    verifyUrl: 'https://services.gst.gov.in/services/searchtp',
  },
  {
    kind: 'udyam',
    label: 'MSME (Udyam) registered',
    detail: 'Micro enterprise',
    number: 'UDYAM-MH-17-0240148',
    location: site.branch,
    verifyUrl: 'https://udyamregistration.gov.in/Udyam_Verify.aspx',
  },
] as const

export const addressOneLine = [
  site.address.line1,
  site.address.line2,
  `${site.address.city} ${site.address.pincode}`,
].join(', ')

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${addressOneLine}, ${site.address.state}`,
)}`
