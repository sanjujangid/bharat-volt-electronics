/**
 * Business details in one place. Values marked TODO are placeholders:
 * replace them before going live.
 */
export const site = {
  name: 'Bharat Volt',
  legalName: 'Bharat Volt Electronics',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bharatvolt.com',
  tagline: 'RO purifiers and Aerixa kitchen appliances, fitted and serviced at home',

  whatsapp: '919649455856',
  phone: '+91 96494 55856',
  // TODO: real public email
  email: 'hello@bharatvolt.com',

  address: {
    line1: 'Shop No. 1, Nangal Puliya',
    line2: 'Opposite Vardhman Horizon, Jhotwara',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302039',
  },
  // TODO: confirm opening hours
  hours: [
    { days: 'Monday to Saturday', time: '10:00 am to 8:30 pm' },
    { days: 'Sunday', time: '11:00 am to 5:00 pm' },
  ],
} as const

export const addressOneLine = [
  site.address.line1,
  site.address.line2,
  `${site.address.city} ${site.address.pincode}`,
].join(', ')

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${addressOneLine}, ${site.address.state}`,
)}`
