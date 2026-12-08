export type ChimneyVisual = { kind: 'chimney'; width: 60 | 75 | 90; glass?: 'single' | 'three'; shape?: 't' }
export type StoveVisual = { kind: 'stove'; burners: 2 | 3 | 4; top: 'glass' | 'steel' }

export type Product = {
  slug: string
  name: string
  category: CategorySlug
  price: number // ₹, GST inclusive
  mrp: number
  summary: string
  description: string
  highlights: string[]
  specs: { label: string; value: string }[]
  warranty: string
  visual: ChimneyVisual | StoveVisual
  /** Optional real photo in /public, replaces the drawing when set */
  image?: string
}

export type CategorySlug = 'chimneys' | 'gas-stoves'

export const categories: { slug: CategorySlug; name: string; summary: string }[] = [
  {
    slug: 'chimneys',
    name: 'Kitchen chimneys',
    summary: 'Aerixa hoods from 60 to 90 cm, with standard and BLDC motors',
  },
  {
    slug: 'gas-stoves',
    name: 'Gas stoves',
    summary: 'Aerixa two, three and four burner stoves in glass and steel',
  },
]

/** Sold and serviced at the showroom, not listed online yet */
export const showroomRange = ['RO water purifiers', 'Air coolers', 'Geysers', 'Ceiling fans', 'LED lighting']

const chimney = (
  slug: string,
  name: string,
  price: number,
  mrp: number,
  o: {
    width: 60 | 75 | 90
    motor: string
    blower: string
    warranty: string
    bldc?: boolean
    glass?: 'single' | 'three'
    shape?: 't'
    summary: string
    description: string
    highlights: string[]
  },
): Product => ({
  slug,
  name,
  category: 'chimneys',
  price,
  mrp,
  summary: o.summary,
  description: o.description,
  highlights: o.highlights,
  warranty: o.warranty,
  specs: [
    { label: 'Width', value: `${o.width} cm` },
    { label: 'Motor', value: o.motor },
    { label: 'Blower', value: o.blower },
    ...(o.glass ? [{ label: 'Front', value: o.glass === 'three' ? 'Three glass panels' : 'Single glass panel' }] : []),
    ...(o.shape ? [{ label: 'Shape', value: 'T-shape hood' }] : []),
    { label: 'Warranty', value: o.warranty },
  ],
  visual: { kind: 'chimney', width: o.width, glass: o.glass, shape: o.shape },
})

const stove = (
  slug: string,
  name: string,
  price: number,
  mrp: number,
  o: {
    burners: 2 | 3 | 4
    top: 'glass' | 'steel'
    brass?: boolean
    topLabel: string
    warranty: string
    summary: string
    description: string
    highlights: string[]
  },
): Product => ({
  slug,
  name,
  category: 'gas-stoves',
  price,
  mrp,
  summary: o.summary,
  description: o.description,
  highlights: o.highlights,
  warranty: o.warranty,
  specs: [
    { label: 'Burners', value: String(o.burners) },
    ...(o.brass ? [{ label: 'Burner material', value: 'Brass' }] : []),
    { label: 'Ignition', value: 'Auto ignition' },
    { label: 'Top', value: o.topLabel },
    { label: 'Warranty', value: o.warranty },
  ],
  visual: { kind: 'stove', burners: o.burners, top: o.top },
})

export const products: Product[] = [
  chimney('aerixa-ik-60', 'Aerixa IK-60', 4290, 5062, {
    width: 60, motor: '90 W', blower: '5 inch plastic', warranty: '1 year comprehensive',
    summary: 'A compact 60 cm hood for small kitchens',
    description: 'The IK-60 is the simplest hood in the range: a 60 cm body, a 90 W motor and a 5 inch blower. It suits a small kitchen with a two-burner stove and light daily cooking.',
    highlights: ['60 cm body for compact kitchens', '90 W motor, low running cost', '1 year comprehensive warranty'],
  }),
  chimney('aerixa-ather-60', 'Aerixa Ather 60', 6890, 8130, {
    width: 60, motor: '180 W', blower: '6 inch metal', warranty: '2 years comprehensive',
    summary: '60 cm hood with a 180 W motor and metal blower',
    description: 'The Ather 60 pairs a 180 W motor with a 6 inch metal blower, a step up in suction from the IK-60 for daily tadka and frying in a 60 cm space.',
    highlights: ['180 W motor', '6 inch metal blower', '2 years comprehensive warranty'],
  }),
  chimney('aerixa-osmos', 'Aerixa Osmos 75', 7150, 8437, {
    width: 75, motor: '200 W', blower: '6 inch plastic', warranty: '2 years comprehensive',
    summary: '75 cm hood for three-burner stoves',
    description: 'The Osmos covers a wider 75 cm, so smoke from all three burners is drawn in. A 200 W motor and 6 inch blower handle heavy daily cooking.',
    highlights: ['75 cm width', '200 W motor', '2 years comprehensive warranty'],
  }),
  chimney('aerixa-kagu-60', 'Aerixa Kagu 60', 7150, 8437, {
    width: 60, motor: '200 W', blower: '6 inch plastic', warranty: '2 years comprehensive',
    summary: 'The strongest 60 cm hood with a standard motor',
    description: 'The Kagu 60 puts a 200 W motor into a 60 cm body, for small kitchens that cook a lot of fried and tempered food.',
    highlights: ['200 W motor in a 60 cm body', '6 inch blower', '2 years comprehensive warranty'],
  }),
  chimney('aerixa-ather-75', 'Aerixa Ather 75', 7579, 8943, {
    width: 75, motor: '200 W', blower: '6 inch metal', warranty: '3 years on motor',
    summary: '75 cm hood with a metal blower and 3 year motor cover',
    description: 'The Ather 75 combines a 75 cm width with a 200 W motor and a 6 inch metal blower. The motor is covered for three years.',
    highlights: ['75 cm width', '200 W motor, 6 inch metal blower', '3 years warranty on motor'],
  }),
  chimney('aerixa-ather-90', 'Aerixa Ather 90', 8320, 9818, {
    width: 90, motor: '180 W', blower: '6 inch metal', warranty: '3 years on motor',
    summary: '90 cm hood for four-burner stoves and long counters',
    description: 'At 90 cm the Ather 90 spans a full four-burner stove. A 180 W motor and 6 inch metal blower keep the whole cooktop clear.',
    highlights: ['90 cm width', '180 W motor, 6 inch metal blower', '3 years warranty on motor'],
  }),
  chimney('aerixa-oya-bldc', 'Aerixa Oya BLDC 75', 9490, 11198, {
    width: 75, motor: '130 W BLDC', blower: '8.25 inch metal', warranty: '5 years on BLDC motor', bldc: true,
    summary: '75 cm hood with a quiet, power-saving BLDC motor',
    description: 'The Oya uses a 130 W BLDC motor, which draws less power and runs quieter than a standard motor, with a large 8.25 inch metal blower. The motor is covered for five years.',
    highlights: ['130 W BLDC motor, lower power use', '8.25 inch metal blower', '5 years warranty on motor'],
  }),
  chimney('aerixa-oya-60', 'Aerixa Oya 60', 9880, 11658, {
    width: 60, motor: '200 W', blower: '6 inch metal', warranty: '3 years on motor',
    summary: '60 cm hood with a 200 W motor and metal blower',
    description: 'The Oya 60 brings a 200 W motor and a 6 inch metal blower to a 60 cm body, with three years of motor cover.',
    highlights: ['200 W motor', '6 inch metal blower', '3 years warranty on motor'],
  }),
  chimney('aerixa-nova-t-bldc-75', 'Aerixa Nova-T BLDC 75', 11050, 13039, {
    width: 75, motor: '130 W BLDC', blower: '8.25 inch metal', warranty: '5 years on BLDC motor', bldc: true, shape: 't',
    summary: '75 cm T-shape hood with a BLDC motor',
    description: 'The Nova-T has a slim T-shape hood that keeps the wall above the stove open. Inside is a 130 W BLDC motor with an 8.25 inch metal blower.',
    highlights: ['T-shape hood', '130 W BLDC motor', '5 years warranty on motor'],
  }),
  chimney('aerixa-nova-t-bldc-90', 'Aerixa Nova-T BLDC 90', 11830, 13959, {
    width: 90, motor: '130 W BLDC', blower: '8.25 inch metal', warranty: '5 years on BLDC motor', bldc: true, shape: 't',
    summary: '90 cm T-shape hood with a BLDC motor',
    description: 'The 90 cm Nova-T covers a four-burner stove with the same T-shape and 130 W BLDC motor as the 75 cm model.',
    highlights: ['90 cm T-shape hood', '130 W BLDC motor', '5 years warranty on motor'],
  }),
  chimney('aerixa-vayu-bldc', 'Aerixa Vayu BLDC 60', 12350, 14573, {
    width: 60, motor: '130 W BLDC', blower: '8.25 inch metal', warranty: '5 years on BLDC motor', bldc: true, glass: 'three',
    summary: '60 cm hood with a three-glass front and BLDC motor',
    description: 'The Vayu has a front of three glass panels over a 130 W BLDC motor and 8.25 inch metal blower, for kitchens where the hood is on show.',
    highlights: ['Three glass panel front', '130 W BLDC motor', '5 years warranty on motor'],
  }),
  chimney('aerixa-vento-bldc', 'Aerixa Vento BLDC 60', 13910, 16414, {
    width: 60, motor: '130 W BLDC', blower: '8.25 inch metal', warranty: '5 years on BLDC motor', bldc: true, glass: 'single',
    summary: '60 cm hood with a single glass front and BLDC motor',
    description: 'The Vento has one clean glass panel across the front, a 130 W BLDC motor and an 8.25 inch metal blower.',
    highlights: ['Single glass panel front', '130 W BLDC motor', '5 years warranty on motor'],
  }),
  stove('aerixa-pyros-duo', 'Aerixa Pyros 2 Burner', 3055, 3605, {
    burners: 2, top: 'glass', topLabel: 'Toughened glass', warranty: '1 year comprehensive',
    summary: 'Two-burner glass top stove with auto ignition',
    description: 'The Pyros is a two-burner stove with a toughened glass top and auto ignition, sized for small families and compact counters.',
    highlights: ['2 burners', 'Auto ignition', 'Toughened glass top'],
  }),
  stove('aerixa-magmus-trio', 'Aerixa Magmus 3 Burner', 3575, 4219, {
    burners: 3, top: 'glass', topLabel: 'Toughened glass', warranty: '1 year comprehensive',
    summary: 'Three-burner glass top stove with auto ignition',
    description: 'The Magmus adds a third burner to a toughened glass top with auto ignition, for families that cook several dishes at once.',
    highlights: ['3 burners', 'Auto ignition', 'Toughened glass top'],
  }),
  stove('aerixa-glasstop-trio', 'Aerixa Glass Top 3 Burner', 8450, 9971, {
    burners: 3, top: 'glass', brass: true, topLabel: 'Thick toughened glass', warranty: '2 years comprehensive',
    summary: 'Three brass burners on a thick glass top',
    description: 'Three brass burners on a thicker glass top with heavy pan supports for kadai and pressure cookers.',
    highlights: ['3 brass burners', 'Thick glass top, heavy pan supports', '2 years comprehensive warranty'],
  }),
  stove('aerixa-glasstop-quad', 'Aerixa Glass Top 4 Burner', 9360, 11045, {
    burners: 4, top: 'glass', brass: true, topLabel: 'Thick toughened glass', warranty: '2 years comprehensive',
    summary: 'Four brass burners on a thick glass top',
    description: 'Four brass burners with room between them for large vessels, on a thick toughened glass top.',
    highlights: ['4 brass burners', 'Spaced for large vessels', '2 years comprehensive warranty'],
  }),
  stove('aerixa-ss-trio', 'Aerixa Steel 3 Burner', 9750, 11505, {
    burners: 3, top: 'steel', brass: true, topLabel: 'Stainless steel', warranty: '5 years on body',
    summary: 'Three brass burners on a stainless steel body',
    description: 'A stainless steel body that does not rust or chip, with three brass burners. The body is covered for five years.',
    highlights: ['3 brass burners', 'Rust-proof stainless steel body', '5 years warranty on body'],
  }),
  stove('aerixa-ss-quad', 'Aerixa Steel 4 Burner', 11440, 13499, {
    burners: 4, top: 'steel', brass: true, topLabel: 'Stainless steel', warranty: '5 years on body',
    summary: 'Four brass burners on a stainless steel body',
    description: 'The largest stove in the range: four brass burners on a stainless steel body that wipes clean, with five years of body cover.',
    highlights: ['4 brass burners', 'Stainless steel body, easy to clean', '5 years warranty on body'],
  }),
]

export const getProduct = (slug: string) => products.find(p => p.slug === slug)
export const productsIn = (c: CategorySlug) => products.filter(p => p.category === c)
export const offPct = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100)
