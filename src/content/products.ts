/**
 * Catalog. RO purifiers are other makers' models that Bharat Volt chooses,
 * sells, rents and services on its own terms; names, series and photos are as
 * the makers printed them (cut out of their posters). Aerixa products are
 * copied from aerixa.in (Bharat Volt is an authorised Aerixa dealer); photos
 * are Aerixa's, used with permission. No prices: price on enquiry.
 */

import { defaultImage, resolveColours, stock, strayStockSlugs } from './stock.ts'

export type CategorySlug = 'ro' | 'chimneys' | 'hobs' | 'induction' | 'geysers' | 'small-appliances'

/** A body colour of one model; colours without a photo are listed as text, never as a swatch that swaps the photo */
export type Colour = { label: string; swatch: string; image?: string; status: 'in-stock' | 'out-of-stock' }

export type Product = {
  slug: string
  name: string
  brand: 'Aerixa' | 'RO'
  /** RO only: the maker's series name, shown as the eyebrow */
  series?: string
  category: CategorySlug
  tagline: string
  description: string
  sizes?: string
  specs: { label: string; value: string }[]
  /** Photo under /public; for RO it is the default colour's photo (see defaultImage) */
  image: string
  /** RO only: the visible colours from stock.json */
  colours?: Colour[]
  /** From stock.json; products not listed there are in stock */
  stock: 'in-stock' | 'out-of-stock'
  /** RO only: model highlights, shown large */
  features?: string[]
}

export function productEyebrow(p: Product): string {
  return p.brand === 'RO' ? `${p.series} · sold, fitted and serviced by Bharat Volt` : 'Aerixa · authorised dealer'
}

/** Short label above a product card: the series for RO models, the brand otherwise */
export const cardEyebrow = (p: Product): string => p.series ?? p.brand

/** Meta description line per brand */
export const brandMeta: Record<Product['brand'], string> = {
  Aerixa: 'Authorised Aerixa dealer.',
  RO: 'Sold, fitted, rented and serviced by Bharat Volt.',
}

export const categories: { slug: CategorySlug; name: string; summary: string }[] = [
  { slug: 'ro', name: 'RO water purifiers', summary: 'Seven RO + UV + Copper/Alkaline/Zinc purifiers, fitted, rented and serviced by our team' },
  { slug: 'chimneys', name: 'Kitchen chimneys', summary: 'Aerixa filterless and baffle hoods in matt black, 60 to 90 cm' },
  { slug: 'hobs', name: 'Gas hobs', summary: 'Aerixa forged brass burners on 8 mm toughened glass' },
  { slug: 'induction', name: 'Induction cooktops', summary: 'Aerixa micro-crystal glass cooktop with touch controls' },
  { slug: 'geysers', name: 'Geysers', summary: 'Aerixa instant and storage water heaters, 3 to 25 litres' },
  { slug: 'small-appliances', name: 'Small appliances', summary: 'Aerixa air fryer with digital touch panel' },
]

/** Sold and serviced at the showroom, not listed online yet */
export const showroomRange = ['Air coolers', 'Ceiling fans', 'LED lighting']

/** Owner-given specs shared by every RO model; ranges are approximate */
export const RO_COMMON_SPECS: { label: string; value: string }[] = [
  ['Storage', 'Approx. 10–15 litres'],
  ['Purification rate', '12–15 litres/hour'],
  ['Stages', '7 to 9: Pre-filter, Sediment, Carbon, RO, UV, UF, TDS adjuster, Copper / Alkaline / Zinc'],
  ['Max input TDS', 'Up to 2,500 ppm'],
  ['Mounting', 'Wall-mount and counter-top'],
  ['Size', 'Approx. 40 × 28 × 52 cm'],
  ['Weight', 'Approx. 8–10 kg (dry)'],
  ['Warranty', '1 year comprehensive'],
  ['Sediment and carbon filters', '4,500–6,000 litres or 6–12 months, depending on input TDS'],
  ['RO membrane', '6,000–9,000 litres or 1–2 years, depending on input TDS'],
  ['Power', '24–36 W, 230 V AC, 50 Hz'],
  ['Body', 'Food-grade ABS, ISI-marked electrical components'],
].map(([label, value]) => ({ label, value }))

const common = (label: string) => RO_COMMON_SPECS.find(s => s.label === label)!

type ROIn = Pick<Product, 'slug' | 'name' | 'series' | 'tagline' | 'description' | 'features'> & { purification: string }

const stockOf = (slug: string): Product['stock'] => stock.products[slug] ?? 'in-stock'

const ro = (r: ROIn): Product => {
  const colours = resolveColours(r.slug, stock.ro[r.slug])
  return {
    slug: r.slug,
    name: r.name,
    brand: 'RO',
    series: r.series,
    category: 'ro',
    tagline: r.tagline,
    description: r.description,
    specs: [
      { label: 'Purification', value: r.purification },
      { label: 'Colours', value: colours.map(c => c.label).join(', ') },
      common('Storage'),
      common('Purification rate'),
    ],
    image: defaultImage(colours),
    colours,
    features: r.features,
    stock: stockOf(r.slug),
  }
}

type ChimneyIn = {
  slug: string
  name: string
  tagline: string
  description: string
  sizes: string
  specs: [string, string][]
}

const chimney = (c: ChimneyIn): Product => ({
  slug: c.slug,
  name: c.name,
  brand: 'Aerixa',
  category: 'chimneys',
  tagline: c.tagline,
  description: c.description,
  sizes: c.sizes,
  specs: [['Available sizes', c.sizes], ...c.specs].map(([label, value]) => ({ label, value })),
  image: `/products/${c.slug}.${EXT[c.slug] ?? 'jpeg'}`,
  stock: stockOf(c.slug),
})

const aerixa = (
  slug: string,
  name: string,
  category: CategorySlug,
  tagline: string,
  description: string,
  specs: [string, string][],
  sizes?: string,
): Product => ({
  slug,
  name,
  brand: 'Aerixa',
  category,
  tagline,
  description,
  sizes,
  specs: specs.map(([label, value]) => ({ label, value })),
  image: `/products/${slug}.${EXT[slug] ?? 'jpeg'}`,
  stock: stockOf(slug),
})

const EXT: Record<string, string> = {
  'aerixa-oya-chimney': 'webp',
  'aerixa-lumira-chimney': 'webp',
  'aerixa-chetak-chimney': 'webp',
  'aerixa-nova-chimney': 'webp',
  'aerixa-sonic-chimney': 'webp',
  'aerixa-lumina-induction': 'webp',
  'aerixa-osmos-geyser': 'webp',
  'aerixa-air-fryer': 'webp',
}

export const products: Product[] = [
  ro({
    slug: 'aqua-grand-plus', name: 'Aqua Grand+', series: 'Aqua Grand',
    tagline: 'Every filter on show under a clear top',
    description: 'Aqua Grand+ puts the whole purification train under a clear cover, so you can see each cartridge at work. A 100 GPD booster pump keeps the flow steady on low-pressure lines, and six stage indicators on the cabinet show RO, UV, UF, TDS, alkaline and copper at a glance.',
    purification: 'RO + UV + UF + TDS + Alkaline + Copper',
    features: ['Clear top cover shows every filter', '100 GPD booster pump', 'Stage indicators: RO, UV, UF, TDS, ALK, Cu', 'Imported mould body'],
  }),
  ro({
    slug: 'aqua-veda', name: 'Aqua Veda', series: 'Apple Water Purifier',
    tagline: 'A tank you can lift out and wash',
    description: 'Aqua Veda keeps things simple to live with: the storage tank lifts out for cleaning, LED indicators show what the purifier is doing, and the Zinc, Copper and Alkaline stage finishes the water after RO. It comes in four body colours to suit the kitchen.',
    purification: 'RO + Zinc + Copper + Alkaline',
    features: ['Detachable tank', 'LED indicators', 'Four colours'],
  }),
  ro({
    slug: 'aquatica', name: 'Aquatica', series: 'Nexus Series',
    tagline: 'Touch to start, copper at the tap',
    description: 'Aquatica pairs a sculpted cabinet with an angled window over the filters and a touch-and-start panel. Water runs through RO and UV, then the Alkaline, Copper and Zinc stages, and pours from a copper-finish tap.',
    purification: 'RO + UV + Alkaline + Copper + Zinc',
    features: ['Touch & Start', 'Copper-finish tap', 'Angled window over the filters', 'Triple Power Technology'],
  }),
  ro({
    slug: 'ai-qua', name: 'Ai Qua', series: 'Organic Series',
    tagline: 'Seven stages, read at a glance',
    description: 'Ai Qua runs the full train, RO, UV and UF, then Alkaline, Copper and Zinc with a TDS adjuster, and shows its state on a smart LED panel. The copper-finish handle on the black model and the 100% ABS body make it as easy to live with as it is to look at.',
    purification: 'RO + UV + UF + Alkaline + Copper + Zinc + TDS',
    features: ['Smart LED indicator', 'Copper-finish handle (black)', '100% ABS body'],
  }),
  ro({
    slug: 'multipro', name: 'MultiPro', series: 'Nexus Series',
    tagline: 'TDS controller and pH enhancer built in',
    description: 'MultiPro lets the technician set the TDS to suit your water, and lifts the pH with its alkaline stage. The black model carries a hex-pattern body; the white model shows its filters under a clear top.',
    purification: 'RO + UV + Zinc + Copper + Alkaline',
    features: ['TDS controller', 'pH enhancer', 'LED indicators', 'Hex-pattern body'],
  }),
  ro({
    slug: 'brio', name: 'Brio', series: 'Nexus Series',
    tagline: 'A copper or silver face, on a black or white body',
    description: 'Brio wraps its control panel in a copper or silver front and shows Power, Purifying and Tank full on an LED strip. Behind it, RO and UV are followed by the Alkaline, Copper and Zinc stages.',
    purification: 'RO + UV + Alkaline + Copper + Zinc',
    features: ['Copper or silver front panel', 'LED panel: Power, Purifying, Tank full', 'Triple Power Technology'],
  }),
  ro({
    slug: 'atlas', name: 'Atlas', series: 'Atlas',
    tagline: 'Faceted, quiet, minimal',
    description: 'Atlas is the cleanest design in the range: a faceted body, a single vertical LED panel for Power, Purification and Tank full, and a 3-in-1 Zinc, Copper and Alkaline stage after RO.',
    purification: 'RO + Zinc + Copper + Alkaline',
    features: ['Faceted body', 'LED panel: Power, Purification, Tank full', '3-in-1 Zinc, Copper, Alkaline'],
  }),

  chimney({
    slug: 'aerixa-aether-chimney', name: 'AETHER AC BLDC', tagline: 'Filterless BLDC hood with heat auto clean',
    description: 'AETHER has a quiet BLDC motor that pulls out heavy smoke and cooking smells, heat auto clean, and a top glass front.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Push button (3 speed)'], ['Motor power', '180 W'], ['Blower and housing', 'Metal (9.5 inch)'], ['Lighting', 'Rectangle LED lights']],
  }),
  chimney({
    slug: 'aerixa-kagu-chimney', name: 'KAGU Premium Series', tagline: 'Edge-to-edge glass, filterless, touch control',
    description: 'KAGU has edge-to-edge tempered glass over a filterless extraction system, with touch control and heat auto clean. Its shape keeps oil from building up on the hood.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vayu-chimney', name: 'VAYU AC BLDC', tagline: 'Dual suction chambers and 9-speed touch control',
    description: 'VAYU brings dual suction chambers and a responsive gesture control system to the kitchen. The compact footprint makes it suit modular kitchens.',
    sizes: '60, 75, 90 cm',
    specs: [['Design', 'Three glasses'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W BLDC'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vento-chimney', name: 'VENTO AC BLDC', tagline: 'Single-glass filterless hood for heavy Indian cooking',
    description: 'VENTO has a single glass front and a heavy-duty centrifugal fan built for heavy Indian cooking, with heat auto clean and 9-speed touch control.',
    sizes: '60, 90 cm',
    specs: [['Design', 'Single glass'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-oya-chimney', name: 'OYA AC BLDC', tagline: 'Top-glass filterless hood with 3-speed touch',
    description: 'The OYA series pairs a top glass design with BLDC extraction. Heat clean and motion sensor technology keep maintenance low.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-lumira-chimney', name: 'LUMIRA AC BLDC', tagline: 'Ductless, with a charcoal filter option',
    description: 'The LUMIRA series is a ductless chimney with a twin charcoal filter option and aluminium duct pipe compatibility. It delivers 1350 m³/hr suction from a 130 W motor and adapts to any kitchen layout.',
    sizes: '60, 75, 90 cm',
    specs: [['Configuration', 'Ductless (charcoal filter option)'], ['Finish', 'Matt black'], ['Suction power', '1350 ± 10 m³/hr'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)']],
  }),
  chimney({
    slug: 'aerixa-ik-60', name: 'IK 60 (AC)', tagline: 'Baffle filter and push buttons, 60 cm',
    description: 'The IK 60 brings essential ventilation with a durable baffle filter and classic push-button controls. Its lightweight plastic housing makes installation easy, and two round LED lights light the cooktop.',
    sizes: '60 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Baffle filter'], ['Controls', 'Push button (3 speed)'], ['Motor power', '90 W'], ['Housing and blower', 'Plastic'], ['Lighting', 'Round LED lights (2)']],
  }),
  chimney({
    slug: 'aerixa-chetak-chimney', name: 'CHETAK (BLDC)', tagline: '1,600–1,800 m³/hr suction from a 110 W BLDC motor',
    description: 'The CHETAK series is built for extraction: 1600 to 1800 m³/hr suction from an efficient 110 W BLDC motor. Hand motion and 9-speed touch control keep cooking hands-free.',
    sizes: '90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '110 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-nova-chimney', name: 'NOVA AC BLDC', tagline: '9+1 speed touch control, filterless',
    description: 'The NOVA series has a 9+1 speed touch control for precise extraction, while the top glass design and filterless technology keep maintenance easy.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9+1 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-sonic-chimney', name: 'SONIC (BLDC)', tagline: '1,600–1,800 m³/hr suction for large kitchens',
    description: 'Built for intensive cooking, the SONIC series delivers 1600 to 1800 m³/hr suction. A 130 W BLDC motor and hand motion sensors give hands-free ventilation for large kitchens.',
    sizes: '90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),

  aerixa('aerixa-brass-hob', 'Aerixa Brass Hob', 'hobs', 'Forged brass burners on 8 mm toughened glass',
    'Heavy-duty cast iron pan supports and forged brass burners give an even, high-intensity flame for searing, simmering and everything in between.',
    [['Burner material', '100% forged brass'], ['Ignition', 'Auto-electric ignition'], ['Top surface', '8 mm toughened glass'], ['Pan supports', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),
  aerixa('aerixa-premium-4-burner-hob', 'Aerixa Premium 4-Burner Hob', 'hobs', 'Four brass burners with flame failure safety',
    'Four forged brass burners give exact temperature control. The tempered glass surface resists thermal shock, so it is safe as well as good to look at.',
    [['Burners', '4 forged brass burners'], ['Top surface', '8 mm toughened glass'], ['Ignition', 'Auto-electric'], ['Pan support', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),

  aerixa('aerixa-lumina-induction', 'LUMINA Induction', 'induction', '2000 W with 8 preset Indian menus',
    'The LUMINA cooktop heats fast and uses energy well. Its micro-crystal glass is scratch-resistant and easy to clean, and the touch panel gives exact control over temperature.',
    [['Power', '2000 W fast boil'], ['Surface', 'A-grade micro-crystal glass'], ['Controls', 'Feather touch panel'], ['Safety', 'Auto pan detection'], ['Cooking modes', '8 preset Indian menus']]),

  aerixa('aerixa-aether-geyser', 'AETHER Geyser', 'geysers', 'Instant geyser in 3 or 5 litres, rust-proof body',
    'The AETHER series gives instant, consistent hot water with a low energy footprint. A rust-proof ABS body and a quality heating element add durability and shock protection.',
    [['Capacity', '3 or 5 litres'], ['Power', '3000 W'], ['Pressure', '6.0 bar'], ['Body material', 'ABS plastic (rust proof)'], ['Safety', 'Advanced system and shock protection']], '3, 5 L'),
  aerixa('aerixa-kagu-geyser', 'KAGU Instant Geyser', 'geysers', 'ISI approved, with thermal cutout and anti-siphon',
    'KAGU brings rapid heating and safety to the bathroom, with an ISI approved rust-proof inner tank, a preset thermal cutout and anti-siphon protection.',
    [['Capacity', '10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Heating element', 'High quality element'], ['Safety features', 'Thermal cutout and anti-siphon'], ['Certification', 'ISI approved']], '10, 15, 25 L'),
  aerixa('aerixa-kepa-geyser', 'KEPA Storage Geyser', 'geysers', 'PUF insulation holds heat longer, 8 bar for high-rises',
    'Designed for families, KEPA has PUF insulation for longer heat retention. With 8-bar pressure compatibility and a multi-function safety valve, it suits high-rise apartments.',
    [['Capacity', '5, 10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Insulation', 'PUF insulation'], ['Safety', 'Multi-function valve and thermostat']], '5, 10, 15, 25 L'),
  aerixa('aerixa-lumira-geyser', 'LUMIRA Storage Geyser', 'geysers', 'Rust-proof tank and LED indicators, 3 to 10 litres',
    'LUMIRA combines a rust-proof inner tank, energy-efficient heating and a precise thermostat for safe, reliable hot water for any family size.',
    [['Capacity', '3, 5 or 10 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Features', 'PUF insulation and LED indicators'], ['Safety', 'Multi-function valve and fire retardant cord']], '3, 5, 10 L'),
  aerixa('aerixa-oya-geyser', 'OYA Instant Geyser', 'geysers', 'Compact instant geyser in 3 or 5 litres',
    'OYA heats water instantly. Its compact, rust-proof and anti-corrosion body keeps maintenance low.',
    [['Capacity', '3 or 5 litres'], ['Heating', 'Instant heating technology'], ['Body material', 'Rust proof and anti-corrosion'], ['Design', 'Highly compact'], ['Reliability', 'Low maintenance and safe']], '3, 5 L'),
  aerixa('aerixa-osmos-geyser', 'OSMOS Storage Geyser', 'geysers', 'Stainless steel tank, 5 to 25 litres',
    'OSMOS is built around a stainless steel tank for a long life. Multi-safety protection and a quality heating element give an efficient, secure hot water supply.',
    [['Capacity', '5, 10, 15 or 25 litres'], ['Tank material', 'Stainless steel'], ['Heating element', 'High quality element'], ['Safety', 'Multi safety protection'], ['Efficiency', 'Energy efficient']], '5, 10, 15, 25 L'),

  aerixa('aerixa-air-fryer', 'AERIXA Air Fryer', 'small-appliances', '5.5 litres, 8 preset modes, up to 200°C',
    'Fries with little or no oil: hot air circulates all round the basket for an even crisp. A digital touch panel and a non-stick basket that is easy to clean.',
    [['Capacity', '5.5 litres'], ['Technology', '360° rapid air circulation'], ['Controls', 'Digital touch panel'], ['Programs', '8 preset cooking modes'], ['Temperature', 'Up to 200°C']]),
]

// A slug in stock.json that is not a product fails the build
const stray = strayStockSlugs(stock, products)
if (stray.length) throw new Error(`stock.json: not a product: ${stray.join(', ')}`)

export const getProduct = (slug: string) => products.find(p => p.slug === slug)
export const productsIn = (c: CategorySlug) => products.filter(p => p.category === c)
