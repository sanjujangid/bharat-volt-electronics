/**
 * Catalog. RO purifiers are other makers' models that Bharat Volt chooses,
 * sells, rents and services on its own terms; names, series and photos are as
 * the makers printed them (cut out of their posters). Aerixa products are
 * copied from aerixa.in (Bharat Volt is an authorised Aerixa dealer); photos
 * are Aerixa's, used with permission. No prices: price on enquiry.
 */

export type CategorySlug = 'ro' | 'chimneys' | 'hobs' | 'induction' | 'geysers' | 'small-appliances'

/** A body colour of one model; colours without a photo are listed as text, never as a swatch that swaps the photo */
export type Colour = { label: string; swatch: string; image?: string }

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
  /** Photo under /public; for RO it is the first colour's photo */
  image: string
  /** RO only; the first is the default */
  colours?: Colour[]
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
  Aerixa: 'Authorised Aerixa dealer in Jaipur.',
  RO: 'Sold, fitted, rented and serviced by Bharat Volt in Jaipur and Vasai-Virar.',
}

export const categories: { slug: CategorySlug; name: string; summary: string }[] = [
  { slug: 'ro', name: 'RO water purifiers', summary: 'Seven RO + UV + Copper/Alkaline/Zinc purifiers, fitted, rented and serviced by our own team' },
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

const BLACK = 'oklch(0.197 0.004 286)'
const WHITE = 'oklch(0.957 0.004 106.5)'
const img = (name: string) => `/products/ro/${name}.webp`

type ROIn = Pick<Product, 'slug' | 'name' | 'series' | 'tagline' | 'description' | 'features'> & { colours: Colour[]; purification: string }

const ro = (r: ROIn): Product => ({
  slug: r.slug,
  name: r.name,
  brand: 'RO',
  series: r.series,
  category: 'ro',
  tagline: r.tagline,
  description: r.description,
  specs: [
    { label: 'Purification', value: r.purification },
    { label: 'Colours', value: r.colours.map(c => c.label).join(', ') },
    common('Storage'),
    common('Purification rate'),
  ],
  image: r.colours[0].image!,
  colours: r.colours,
  features: r.features,
})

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
    colours: [{ label: 'Black', swatch: BLACK, image: img('aqua-grand-plus-black') }, { label: 'White', swatch: WHITE }],
    features: ['Clear top cover shows every filter', '100 GPD booster pump', 'Stage indicators: RO, UV, UF, TDS, ALK, Cu', 'Imported mould body'],
  }),
  ro({
    slug: 'aqua-veda', name: 'Aqua Veda', series: 'Apple Water Purifier',
    tagline: 'A tank you can lift out and wash',
    description: 'Aqua Veda keeps things simple to live with: the storage tank lifts out for cleaning, LED indicators show what the purifier is doing, and the Zinc, Copper and Alkaline stage finishes the water after RO. It comes in four body colours to suit the kitchen.',
    purification: 'RO + Zinc + Copper + Alkaline',
    colours: [{ label: 'Black', swatch: BLACK, image: img('aqua-veda-black') }, { label: 'Aqua', swatch: 'oklch(0.762 0.094 198.8)' }, { label: 'White', swatch: WHITE }, { label: 'Blue', swatch: 'oklch(0.698 0.09 259.2)' }],
    features: ['Detachable tank', 'LED indicators', 'Four colours'],
  }),
  ro({
    slug: 'aquatica', name: 'Aquatica', series: 'Nexus Series',
    tagline: 'Touch to start, copper at the tap',
    description: 'Aquatica pairs a sculpted cabinet with an angled window over the filters and a touch-and-start panel. Water runs through RO and UV, then the Alkaline, Copper and Zinc stages, and pours from a copper-finish tap.',
    purification: 'RO + UV + Alkaline + Copper + Zinc',
    colours: [{ label: 'Black', swatch: BLACK, image: img('aquatica-black') }, { label: 'White', swatch: WHITE, image: img('aquatica-white') }],
    features: ['Touch & Start', 'Copper-finish tap', 'Angled window over the filters', 'Triple Power Technology'],
  }),
  ro({
    slug: 'ai-qua', name: 'Ai Qua', series: 'Organic Series',
    tagline: 'Seven stages, read at a glance',
    description: 'Ai Qua runs the full train, RO, UV and UF, then Alkaline, Copper and Zinc with a TDS adjuster, and shows its state on a smart LED panel. The copper-finish handle and 100% ABS body make it as easy to live with as it is to look at.',
    purification: 'RO + UV + UF + Alkaline + Copper + Zinc + TDS',
    colours: [{ label: 'Black', swatch: BLACK, image: img('ai-qua-black') }],
    features: ['Smart LED indicator', 'Copper-finish handle', '100% ABS body'],
  }),
  ro({
    slug: 'multipro', name: 'MultiPro', series: 'Nexus Series',
    tagline: 'TDS controller and pH enhancer built in',
    description: 'MultiPro lets the technician set the TDS to suit your water, and lifts the pH with its alkaline stage. The black model carries a hex-pattern body; the white model shows its filters under a clear top.',
    purification: 'RO + UV + Zinc + Copper + Alkaline',
    colours: [{ label: 'Black', swatch: BLACK, image: img('multipro-black') }, { label: 'White', swatch: WHITE, image: img('multipro-white') }],
    features: ['TDS controller', 'pH enhancer', 'LED indicators', 'Hex-pattern body'],
  }),
  ro({
    slug: 'brio', name: 'Brio', series: 'Nexus Series',
    tagline: 'A copper face on a black body',
    description: 'Brio wraps its control panel in a copper front and shows Power, Purifying and Tank full on an LED strip. Behind it, RO and UV are followed by the Alkaline, Copper and Zinc stages.',
    purification: 'RO + UV + Alkaline + Copper + Zinc',
    colours: [{ label: 'Black', swatch: BLACK, image: img('brio-black') }],
    features: ['Copper front panel', 'LED panel: Power, Purifying, Tank full', 'Triple Power Technology'],
  }),
  ro({
    slug: 'atlas', name: 'Atlas', series: 'Atlas',
    tagline: 'Faceted, quiet, minimal',
    description: 'Atlas is the cleanest design in the range: a faceted body, a single vertical LED panel for Power, Purification and Tank full, and a 3-in-1 Zinc, Copper and Alkaline stage after RO.',
    purification: 'RO + Zinc + Copper + Alkaline',
    colours: [{ label: 'Black', swatch: BLACK, image: img('atlas-black') }, { label: 'White', swatch: WHITE, image: img('atlas-white') }],
    features: ['Faceted body', 'LED panel: Power, Purification, Tank full', '3-in-1 Zinc, Copper, Alkaline'],
  }),

  chimney({
    slug: 'aerixa-aether-chimney', name: 'AETHER AC BLDC', tagline: 'Silence meets supreme suction',
    description: 'The AETHER series redefines kitchen ventilation. Engineered with a whisper-quiet BLDC motor, it extracts heavy smoke and cooking odours. It features auto-clean technology and a buttonless glass fascia, designed for modern kitchens.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Push button (3 speed)'], ['Motor power', '180 W'], ['Blower and housing', 'Metal (9.5 inch)'], ['Lighting', 'Rectangle LED lights']],
  }),
  chimney({
    slug: 'aerixa-kagu-chimney', name: 'KAGU Premium Series', tagline: 'The architectural centrepiece',
    description: 'KAGU is a statement piece. Crafted with edge-to-edge tempered glass and a high-efficiency extraction system, it also lifts the look of the whole kitchen. The aerodynamic design prevents oil residue buildup.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vayu-chimney', name: 'VAYU AC BLDC', tagline: 'Intelligent extraction',
    description: 'VAYU brings dual suction chambers and a responsive gesture control system to the kitchen. The compact footprint makes it suit modular kitchens.',
    sizes: '60, 75, 90 cm',
    specs: [['Design', 'Three glasses'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W BLDC'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vento-chimney', name: 'VENTO AC BLDC', tagline: 'Timeless reliability',
    description: 'The VENTO series combines robust performance with a glass front. Engineered for heavy Indian cooking, its heavy-duty centrifugal fan keeps the kitchen fresh and oil-free day after day.',
    sizes: '60, 90 cm',
    specs: [['Design', 'Single glass'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-oya-chimney', name: 'OYA AC BLDC', tagline: 'Sleek and efficient',
    description: 'The OYA series pairs a top glass design with BLDC extraction. Heat clean and motion sensor technology keep maintenance low.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-lumira-chimney', name: 'LUMIRA AC BLDC', tagline: 'Ductless dual filtration',
    description: 'The LUMIRA series is a ductless chimney with a twin charcoal filter option and aluminium duct pipe compatibility. It delivers 1350 m³/hr suction from a 130 W motor and adapts to any kitchen layout.',
    sizes: '60, 75, 90 cm',
    specs: [['Configuration', 'Ductless (charcoal filter option)'], ['Finish', 'Matt black'], ['Suction power', '1350 ± 10 m³/hr'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)']],
  }),
  chimney({
    slug: 'aerixa-ik-60', name: 'IK 60 (AC)', tagline: 'Classic efficiency',
    description: 'The IK 60 brings essential ventilation with a durable baffle filter and classic push-button controls. Its lightweight plastic housing makes installation easy, and two round LED lights light the cooktop.',
    sizes: '60 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Baffle filter'], ['Controls', 'Push button (3 speed)'], ['Motor power', '90 W'], ['Housing and blower', 'Plastic'], ['Lighting', 'Round LED lights (2)']],
  }),
  chimney({
    slug: 'aerixa-chetak-chimney', name: 'CHETAK (BLDC)', tagline: 'Unrivalled suction power',
    description: 'The CHETAK series is built for extraction: 1600 to 1800 m³/hr suction from an efficient 110 W BLDC motor. Hand motion and 9-speed touch control keep cooking hands-free.',
    sizes: '90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '110 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-nova-chimney', name: 'NOVA AC BLDC', tagline: 'Precision multi-speed control',
    description: 'The NOVA series has a 9+1 speed touch control for precise extraction, while the top glass design and filterless technology keep maintenance easy.',
    sizes: '60, 75, 90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9+1 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-sonic-chimney', name: 'SONIC (BLDC)', tagline: 'High-speed extraction',
    description: 'Built for intensive cooking, the SONIC series delivers 1600 to 1800 m³/hr suction. A 130 W BLDC motor and hand motion sensors give hands-free ventilation for large kitchens.',
    sizes: '90 cm',
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),

  aerixa('aerixa-brass-hob', 'Aerixa Brass Hob', 'hobs', 'Precision flame control',
    'Heavy-duty cast iron pan supports and forged brass burners give an even, high-intensity flame for searing, simmering and everything in between.',
    [['Burner material', '100% forged brass'], ['Ignition', 'Auto-electric ignition'], ['Top surface', '8 mm toughened glass'], ['Pan supports', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),
  aerixa('aerixa-premium-4-burner-hob', 'Aerixa Premium 4-Burner Hob', 'hobs', 'Spacious and powerful',
    'Four forged brass burners give exact temperature control. The tempered glass surface resists thermal shock, so it is safe as well as good to look at.',
    [['Burners', '4 forged brass burners'], ['Top surface', '8 mm toughened glass'], ['Ignition', 'Auto-electric'], ['Pan support', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),

  aerixa('aerixa-lumina-induction', 'LUMINA Induction', 'induction', 'Instant, safe, efficient',
    'The LUMINA cooktop heats fast and uses energy well. Its micro-crystal glass is scratch-resistant and easy to clean, and the touch panel gives exact control over temperature.',
    [['Power', '2000 W fast boil'], ['Surface', 'A-grade micro-crystal glass'], ['Controls', 'Feather touch panel'], ['Safety', 'Auto pan detection'], ['Cooking modes', '8 preset Indian menus']]),

  aerixa('aerixa-aether-geyser', 'AETHER Geyser', 'geysers', 'Rapid, safe, efficient',
    'The AETHER series gives instant, consistent hot water with a low energy footprint. A rust-proof ABS body and a quality heating element add durability and shock protection.',
    [['Capacity', '3 or 5 litres'], ['Power', '3000 W'], ['Pressure', '6.0 bar'], ['Body material', 'ABS plastic (rust proof)'], ['Safety', 'Advanced system and shock protection']], '3, 5 L'),
  aerixa('aerixa-kagu-geyser', 'KAGU Instant Geyser', 'geysers', 'Compact, powerful, reliable',
    'KAGU brings rapid heating and safety to the bathroom, with an ISI approved rust-proof inner tank, a preset thermal cutout and anti-siphon protection.',
    [['Capacity', '10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Heating element', 'High quality element'], ['Safety features', 'Thermal cutout and anti-siphon'], ['Certification', 'ISI approved']], '10, 15, 25 L'),
  aerixa('aerixa-kepa-geyser', 'KEPA Storage Geyser', 'geysers', 'Enduring warmth',
    'Designed for families, KEPA has PUF insulation for longer heat retention. With 8-bar pressure compatibility and a multi-function safety valve, it suits high-rise apartments.',
    [['Capacity', '5, 10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Insulation', 'PUF insulation'], ['Safety', 'Multi-function valve and thermostat']], '5, 10, 15, 25 L'),
  aerixa('aerixa-lumira-geyser', 'LUMIRA Storage Geyser', 'geysers', 'Smart choice, sustainable tomorrow',
    'LUMIRA combines a rust-proof inner tank, energy-efficient heating and a precise thermostat for safe, reliable hot water for any family size.',
    [['Capacity', '3, 5 or 10 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Features', 'PUF insulation and LED indicators'], ['Safety', 'Multi-function valve and fire retardant cord']], '3, 5, 10 L'),
  aerixa('aerixa-oya-geyser', 'OYA Instant Geyser', 'geysers', 'Built to last, safe and reliable',
    'OYA heats water instantly. Its compact, rust-proof and anti-corrosion body keeps maintenance low and runs efficiently for years.',
    [['Capacity', '3 or 5 litres'], ['Heating', 'Instant heating technology'], ['Body material', 'Rust proof and anti-corrosion'], ['Design', 'Highly compact'], ['Reliability', 'Low maintenance and safe']], '3, 5 L'),
  aerixa('aerixa-osmos-geyser', 'OSMOS Storage Geyser', 'geysers', 'Stainless steel durability',
    'OSMOS is built around a stainless steel tank for a long life. Multi-safety protection and a quality heating element give an efficient, secure hot water supply.',
    [['Capacity', '5, 10, 15 or 25 litres'], ['Tank material', 'Stainless steel'], ['Heating element', 'High quality element'], ['Safety', 'Multi safety protection'], ['Efficiency', 'Energy efficient']], '5, 10, 15, 25 L'),

  aerixa('aerixa-air-fryer', 'AERIXA Air Fryer', 'small-appliances', 'Crisp without the guilt',
    'Fried food with up to 90% less oil. Rapid air circulation gives an even golden crisp, with a digital touch panel and an easy-to-clean non-stick basket.',
    [['Capacity', '5.5 litres'], ['Technology', '360° rapid air circulation'], ['Controls', 'Digital touch panel'], ['Programs', '8 preset cooking modes'], ['Temperature', 'Up to 200°C']]),
]

export const getProduct = (slug: string) => products.find(p => p.slug === slug)
export const productsIn = (c: CategorySlug) => products.filter(p => p.category === c)
