/** Service plans. These are the only prices on the site; products stay price on enquiry. */

export type Plan = {
  slug: 'ro-rental' | 'ro-annual' | 'aerixa-annual'
  name: string
  price: string
  period: string
  note?: string
  /** A lower monthly price for a longer commitment, shown under the main price */
  commitment?: { price: string; period: string; term: string }
  /** The prices already include GST */
  gstIncluded?: boolean
  line: string
  bestFor?: string
  includes: string[]
  excludes: string[]
}

export const PLANS: Plan[] = [
  {
    slug: 'ro-rental',
    name: 'RO Rental Plan',
    price: '₹499',
    period: '/month',
    note: '₹1,999 refundable security deposit',
    commitment: { price: '₹399', period: '/month', term: 'on a 12-month plan' },
    gstIncluded: true,
    line: 'Rent an RO purifier for ₹499/month, or ₹399/month on a 12-month plan, including GST, with service and filter changes included while you rent.',
    bestFor: 'Homes, PGs, students and renters who want clean water without a heavy upfront purchase',
    includes: ['RO purifier fitted at your home', 'Service visits and filter changes during the rental', 'Deposit refunded when the purifier is returned', 'Minimum rental 3 months, or 12 months at ₹399'],
    excludes: ['Damage from misuse or tampering'],
  },
  {
    slug: 'ro-annual',
    name: 'RO Annual Service Plan',
    price: '₹2,999',
    period: '/year',
    note: 'With parts',
    gstIncluded: true,
    line: '₹2,999/year — complete RO servicing including replacement parts.',
    includes: ['3 service visits a year', 'Sediment filter, changed once a year', 'Pre-carbon filter, changed once a year', 'Post-carbon filter, changed once a year', 'Copper / Alkaline / Zinc cartridge, changed once a year'],
    excludes: ['RO membrane', 'Pump', 'SMPS adaptor', 'UV lamp', 'Solenoid valve'],
  },
  {
    slug: 'aerixa-annual',
    name: 'Aerixa Service Plan',
    price: '₹2,999',
    period: '/year',
    note: 'Spare parts extra',
    gstIncluded: true,
    line: '₹2,999/year — service and maintenance for your Aerixa kitchen chimney, geyser, hob and other Aerixa appliances (spare parts extra).',
    includes: ['Service and maintenance visits', 'Labour for chimney, geyser, hob and other Aerixa appliances'],
    excludes: ['Spare parts, filters, motors and heating elements (billed separately)'],
  },
]

/** The plans with these slugs, in the order given */
export const pickPlans = (slugs: Plan['slug'][]): Plan[] => slugs.map(s => PLANS.find(p => p.slug === s)!)
