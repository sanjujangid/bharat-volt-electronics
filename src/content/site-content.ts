import { coverageList } from '../config/site.ts'

export const services = [
  { title: 'Chimney installation', detail: 'Wall mounting, core cutting and duct routing to the outside wall' },
  { title: 'Chimney deep clean', detail: 'Filter wash and degreasing of the hood and blower' },
  { title: 'RO installation', detail: 'Fitting and TDS check for your water source' },
  { title: 'RO service and repair', detail: 'Filter and membrane change, leak fixes' },
  { title: 'Cooler repair', detail: 'Motor rewinding and pad replacement' },
  { title: 'Electrical fittings', detail: 'Wiring, MCB setup and switchboard work' },
  { title: 'Site visit before fitting', detail: 'We check the wall, duct path and power point first' },
]

/** RO sale, rent and service: our seven models, and every other brand serviced */
export const roServices = [
  { title: 'Sale and installation', detail: 'Any of our seven models, fitted with a TDS check of your water' },
  { title: 'Yearly maintenance plan', detail: 'Scheduled visits with filter changes, so the purifier never runs on worn filters' },
  { title: 'Filter and membrane change', detail: 'Sediment, carbon, membrane and UV lamp, with the old parts shown to you' },
  { title: 'Repair', detail: 'Leaks, pump and adapter faults, low flow or a change in taste' },
  { title: 'Water test at home', detail: 'We measure TDS before suggesting RO, UV or a copper stage' },
]

/** TODO: sample quotes, replace with real customer words (with permission) before launch */
export const testimonials = [
  { name: 'Rahul S.', area: 'Vaishali Nagar', product: 'Kitchen chimney', quote: 'They explained the difference between the 60 and 75 cm models and the fitting was done the same day.' },
  { name: 'Neha P.', area: 'Jhotwara', product: 'Gas stove', quote: 'I could see the glass and steel stoves side by side at the shop before choosing.' },
  { name: 'Vikas K.', area: 'Murlipura', product: 'RO service', quote: 'The technician changed the filters and left the kitchen clean.' },
]

export const faqs = [
  {
    q: 'How do I buy a product?',
    a: 'Send an enquiry from any product page or visit our store in Jaipur or Vasai-Virar. We reply on WhatsApp with the current price, stock and a fitting date.',
  },
  {
    q: 'Why are purifier prices not shown?',
    a: 'Purifier prices change with stock and offers, so we share today\'s price on WhatsApp the same day you ask, including GST. Our rental and service plans have fixed prices, listed on the site.',
  },
  {
    q: 'How does the RO rental work?',
    a: '₹499 a month with a minimum of 3 months, or ₹399 a month on a 12-month plan, both including GST. Both have a ₹1,999 refundable security deposit. Service and filter changes are included while you rent, and the deposit comes back when the purifier is returned.',
  },
  {
    q: 'Should I rent or buy an RO purifier?',
    a: "Rent if you may move within a year or two, or would rather not pay upfront: ₹399 a month on the 12-month plan comes to ₹4,788 a year including GST, with service and filters included. Buy if you are staying put: you pay once, then ₹2,999 a year including GST on our annual plan with parts. Ask on WhatsApp and we send today's purchase price so you can compare.",
  },
  {
    q: 'How much does RO service cost?',
    a: '₹2,999 a year including GST on our RO annual service plan, for any brand: 3 service visits, and the sediment, pre-carbon, post-carbon and Copper, Alkaline and Zinc filters changed once a year. The membrane, pump, adaptor, UV lamp and solenoid valve are charged separately if they need replacing.',
  },
  {
    q: 'Which cities do you cover?',
    a: `We sell, fit and service RO purifiers and kitchen appliances in ${coverageList}, at the same plan prices in every city, and we are adding technicians in more cities. In another city, send us your city on WhatsApp and we tell you before you pay whether a technician can reach you. In Jaipur, orders confirmed before 4 pm are usually delivered the same day, and chimney fitting is free.`,
  },
  {
    q: 'How does the warranty work?',
    a: "Aerixa products carry the warranty on Aerixa's warranty card, and we tell you the term for your model before you buy. If something goes wrong, contact us and we register the claim for you.",
  },
  {
    q: 'What if the product arrives damaged?',
    a: 'Send us a photo on WhatsApp within 10 days of delivery and we arrange a replacement for damaged or defective units.',
  },
]

/** The FAQ entries with these questions, in that order. Throws when one is renamed, so the build fails. */
export function faqsByQuestion(questions: string[]): { q: string; a: string }[] {
  return questions.map(q => {
    const f = faqs.find(x => x.q === q)
    if (!f) throw new Error(`No FAQ: ${q}`)
    return f
  })
}

export type Post = {
  slug: string
  title: string
  summary: string
  date: string // ISO
  readMinutes: number
  sections: { heading: string; body: string[] }[]
}

export const posts: Post[] = [
  {
    slug: 'which-chimney-size',
    title: 'Which chimney size fits your kitchen?',
    summary: 'Match the hood width to your stove, not your kitchen, and leave room on both sides',
    date: '2026-12-01',
    readMinutes: 3,
    sections: [
      {
        heading: 'Start from the stove',
        body: [
          'A chimney should be at least as wide as the stove under it. Smoke and oil rise in a cone, so a hood narrower than the stove lets the outer burners escape.',
          'For a two or three burner stove, a 60 cm hood is enough. For a three burner stove with wide spacing, or when you cook on all burners at once, choose 75 cm. A four burner stove needs 90 cm.',
        ],
      },
      {
        heading: 'Height and duct',
        body: [
          'Most hoods are mounted 65 to 75 cm above the stove. A short, straight duct to the outside wall keeps suction strong; every bend reduces it.',
          'We check the wall, the duct path and the power point during the site visit before fitting.',
        ],
      },
      {
        heading: 'Suction is not everything',
        body: [
          'A bigger motor moves more air but is louder. For an Indian kitchen with daily tadka and frying, a 180 to 200 W standard motor or a 130 W BLDC motor with a large blower handles the load.',
        ],
      },
    ],
  },
  {
    slug: 'bldc-or-standard-motor',
    title: 'BLDC or standard motor in a chimney',
    summary: 'BLDC motors use less power and run quieter; standard motors cost less up front',
    date: '2026-12-03',
    readMinutes: 3,
    sections: [
      {
        heading: 'What BLDC means',
        body: [
          'BLDC stands for brushless DC. With no brushes rubbing inside, the motor wastes less energy as heat and makes less noise.',
          'In the Aerixa range, the BLDC models use a 130 W motor with a larger 8.25 inch blower, against 180 to 200 W for standard motors with a 6 inch blower.',
        ],
      },
      {
        heading: 'Running cost',
        body: [
          'A chimney runs every time you cook, often for an hour or two a day. A lower wattage motor adds up to a smaller electricity bill over the years.',
        ],
      },
      {
        heading: 'Warranty',
        body: [
          "Warranty terms differ between motor types and models. Ask us for the term on Aerixa's warranty card for the model you choose before you decide.",
        ],
      },
    ],
  },
  {
    slug: 'glass-or-steel-gas-stove',
    title: 'Glass top or steel gas stove',
    summary: 'Glass looks cleaner and wipes easily; steel takes knocks and heat better',
    date: '2026-12-05',
    readMinutes: 2,
    sections: [
      {
        heading: 'Glass top',
        body: [
          'Toughened glass is easy to wipe and looks neat on an open counter. It can chip if a heavy vessel is dropped on an edge, so handle the corners with care.',
        ],
      },
      {
        heading: 'Stainless steel',
        body: [
          'Steel does not chip and does not rust, and it handles heavy kadai and pressure cookers every day. Aerixa covers its steel bodies for 5 years.',
        ],
      },
      {
        heading: 'Burners',
        body: [
          'Brass burners hold heat evenly and last longer than aluminium ones. Count how many dishes you cook at once: most families are well served by three burners.',
        ],
      },
    ],
  },
]

export const getPost = (slug: string) => posts.find(p => p.slug === slug)
