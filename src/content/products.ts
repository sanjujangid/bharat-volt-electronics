/**
 * Catalog. Aerixa products are copied from aerixa.in (Bharat Volt is an
 * authorised Aerixa dealer); photos are Aerixa's, used with permission.
 * RO purifiers are Bharat Volt's own label. No prices: price on enquiry.
 */

export type ChimneyVisual = {
  kind: 'chimney'
  form: 't' | 'curved' | 'vertical' | 'pyramid' | 'ductless'
  glassPanels: 0 | 1 | 3
  width: 60 | 75 | 90
}
export type HobVisual = { kind: 'hob'; burners: 4; support: 'square' | 'ring' }
export type InductionVisual = { kind: 'induction' }
export type GeyserVisual = { kind: 'geyser'; form: 'instant' | 'tank' | 'diamond' | 'cylinder' }
export type AirFryerVisual = { kind: 'airfryer' }
export type ROVisual = { kind: 'ro'; model: string; body: 'white' | 'graphite' | 'copper' }
/** Aqua Royal Blue cabinet RO: gloss cabinet under a clear top that shows the filters */
export type CabinetVisual = { kind: 'cabinet'; finish: 'white' | 'black' | 'blue' }
export type Visual = ChimneyVisual | HobVisual | InductionVisual | GeyserVisual | AirFryerVisual | ROVisual | CabinetVisual

export type CategorySlug = 'ro' | 'chimneys' | 'hobs' | 'induction' | 'geysers' | 'small-appliances'

export type Product = {
  slug: string
  name: string
  brand: 'Aerixa' | 'BharatVolt' | 'Aqua Royal Blue'
  category: CategorySlug
  tagline: string
  description: string
  sizes?: string
  specs: { label: string; value: string }[]
  /** Real photo under /public; the 3D model shows when absent */
  image?: string
  visual: Visual
  /** Colour options of one model, shown as tabs on the 3D viewer; the first is `visual` */
  finishes?: { label: string; visual: Visual }[]
}

/** Product page eyebrow and meta description line, per brand */
export const brandLine: Record<Product['brand'], { eyebrow: string; meta: string }> = {
  Aerixa: { eyebrow: 'Aerixa · authorised dealer', meta: 'Authorised Aerixa dealer in Jaipur.' },
  BharatVolt: { eyebrow: 'BharatVolt RO', meta: 'BharatVolt RO, fitted and serviced by our team.' },
  'Aqua Royal Blue': { eyebrow: 'Aqua Royal Blue · RO', meta: 'Aqua Royal Blue RO, sold, fitted and serviced by our team.' },
}

export const categories: { slug: CategorySlug; name: string; summary: string }[] = [
  { slug: 'ro', name: 'RO water purifiers', summary: 'BharatVolt Aquaneer and Aqua Royal Blue purifiers, fitted and serviced by our own team' },
  { slug: 'chimneys', name: 'Kitchen chimneys', summary: 'Aerixa filterless and baffle hoods in matt black, 60 to 90 cm' },
  { slug: 'hobs', name: 'Gas hobs', summary: 'Aerixa forged brass burners on 8 mm toughened glass' },
  { slug: 'induction', name: 'Induction cooktops', summary: 'Aerixa micro-crystal glass cooktop with touch controls' },
  { slug: 'geysers', name: 'Geysers', summary: 'Aerixa instant and storage water heaters, 3 to 25 litres' },
  { slug: 'small-appliances', name: 'Small appliances', summary: 'Aerixa air fryer with digital touch panel' },
]

/** Sold and serviced at the showroom, not listed online yet */
export const showroomRange = ['Air coolers', 'Ceiling fans', 'LED lighting']

type ChimneyIn = {
  slug: string
  name: string
  tagline: string
  description: string
  sizes: string
  visual: Omit<ChimneyVisual, 'kind'>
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
  visual: { kind: 'chimney', ...c.visual },
})

const aerixa = (
  slug: string,
  name: string,
  category: CategorySlug,
  tagline: string,
  description: string,
  visual: Visual,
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
  visual,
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

const ro = (
  slug: string,
  model: string,
  body: ROVisual['body'],
  tagline: string,
  description: string,
  specs: [string, string][],
): Product => ({
  slug,
  name: `BharatVolt ${model}`,
  brand: 'BharatVolt',
  category: 'ro',
  tagline,
  description,
  specs: specs.map(([label, value]) => ({ label, value })),
  visual: { kind: 'ro', model, body },
})

export const products: Product[] = [
  // RO, own label. Spec rows are the standard configuration; confirm per unit on WhatsApp.
  ro('bharatvolt-aquaneer', 'Aquaneer', 'white', 'Everyday RO for city and borewell water',
    'Aquaneer is the purifier we fit most: a wall-mount RO with UV, a clear view of the filter stages and a steel tap. We check your water TDS before we fit it and set the purifier to suit.',
    [['Purification', 'RO + UV'], ['Storage', '8 litres'], ['Mounting', 'Wall or counter top'], ['Body', 'Gloss white with smoked window'], ['Installation', 'By Bharat Volt, with TDS check']]),
  ro('bharatvolt-aquaneer-pro', 'Aquaneer Pro', 'graphite', 'RO, UV and UF with a live TDS display',
    'Aquaneer Pro adds an ultrafiltration stage and a TDS display on the front, so you can see the water quality before you fill a glass. The graphite body suits darker modular kitchens.',
    [['Purification', 'RO + UV + UF'], ['Storage', '10 litres'], ['Display', 'Live TDS and filter status'], ['Body', 'Graphite with black glass front'], ['Installation', 'By Bharat Volt, with TDS check']]),
  ro('bharatvolt-aquaneer-copper', 'Aquaneer Copper', 'copper', 'RO with a copper stage for families who ask for it',
    'Aquaneer Copper runs RO and UV, then passes the water through a copper stage before the tank. It is the model we suggest when a family asks for copper water without keeping a copper pot.',
    [['Purification', 'RO + UV + Copper'], ['Storage', '10 litres'], ['Mounting', 'Wall or counter top'], ['Body', 'Graphite with copper band'], ['Installation', 'By Bharat Volt, with TDS check']]),
  {
    slug: 'aqua-royal-blue-ro-cabinet',
    name: 'Aqua Royal Blue RO Cabinet',
    brand: 'Aqua Royal Blue',
    category: 'ro',
    tagline: 'RO, UV and UF with alkaline and copper stages',
    description: 'A cabinet purifier we sell and fit alongside our own Aquaneer line. The filters sit under a clear top, so you can see every stage. It runs RO, UV and UF, then alkaline and zinc-copper stages, with a booster pump for low-pressure lines. We check your water TDS before we fit it.',
    specs: [['Purification', 'RO + UV + UF + Alkaline + Copper'], ['Storage', '10 litres'], ['Cabinet', 'White, black or blue'], ['Pump', 'Booster pump'], ['Stage indicators', 'RO, UV, UF, TDS, ALK, Cu'], ['Installation', 'By Bharat Volt, with TDS check']]
      .map(([label, value]) => ({ label, value })),
    visual: { kind: 'cabinet', finish: 'white' },
    finishes: [
      { label: 'White', visual: { kind: 'cabinet', finish: 'white' } },
      { label: 'Black', visual: { kind: 'cabinet', finish: 'black' } },
      { label: 'Blue', visual: { kind: 'cabinet', finish: 'blue' } },
    ],
  },

  chimney({
    slug: 'aerixa-aether-chimney', name: 'AETHER AC BLDC', tagline: 'Silence meets supreme suction',
    description: 'The AETHER series redefines kitchen ventilation. Engineered with a whisper-quiet BLDC motor, it extracts heavy smoke and cooking odours. It features auto-clean technology and a buttonless glass fascia, designed for modern kitchens.',
    sizes: '60, 75, 90 cm', visual: { form: 't', glassPanels: 0, width: 90 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Push button (3 speed)'], ['Motor power', '180 W'], ['Blower and housing', 'Metal (9.5 inch)'], ['Lighting', 'Rectangle LED lights']],
  }),
  chimney({
    slug: 'aerixa-kagu-chimney', name: 'KAGU Premium Series', tagline: 'The architectural centrepiece',
    description: 'KAGU is a statement piece. Crafted with edge-to-edge tempered glass and a high-efficiency extraction system, it also lifts the look of the whole kitchen. The aerodynamic design prevents oil residue buildup.',
    sizes: '60, 75, 90 cm', visual: { form: 'curved', glassPanels: 1, width: 90 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vayu-chimney', name: 'VAYU AC BLDC', tagline: 'Intelligent extraction',
    description: 'VAYU brings dual suction chambers and a responsive gesture control system to the kitchen. The compact footprint makes it suit modular kitchens.',
    sizes: '60, 75, 90 cm', visual: { form: 'vertical', glassPanels: 3, width: 90 },
    specs: [['Design', 'Three glasses'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W BLDC'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-vento-chimney', name: 'VENTO AC BLDC', tagline: 'Timeless reliability',
    description: 'The VENTO series combines robust performance with a glass front. Engineered for heavy Indian cooking, its heavy-duty centrifugal fan keeps the kitchen fresh and oil-free day after day.',
    sizes: '60, 90 cm', visual: { form: 'vertical', glassPanels: 1, width: 90 },
    specs: [['Design', 'Single glass'], ['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-oya-chimney', name: 'OYA AC BLDC', tagline: 'Sleek and efficient',
    description: 'The OYA series pairs a top glass design with BLDC extraction. Heat clean and motion sensor technology keep maintenance low.',
    sizes: '60, 75, 90 cm', visual: { form: 't', glassPanels: 1, width: 60 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (3 speed)'], ['Motor power', '180 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-lumira-chimney', name: 'LUMIRA AC BLDC', tagline: 'Ductless dual filtration',
    description: 'The LUMIRA series is a ductless chimney with a twin charcoal filter option and aluminium duct pipe compatibility. It delivers 1350 m³/hr suction from a 130 W motor and adapts to any kitchen layout.',
    sizes: '60, 75, 90 cm', visual: { form: 'ductless', glassPanels: 1, width: 60 },
    specs: [['Configuration', 'Ductless (charcoal filter option)'], ['Finish', 'Matt black'], ['Suction power', '1350 ± 10 m³/hr'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)']],
  }),
  chimney({
    slug: 'aerixa-ik-60', name: 'IK 60 (AC)', tagline: 'Classic efficiency',
    description: 'The IK 60 brings essential ventilation with a durable baffle filter and classic push-button controls. Its lightweight plastic housing makes installation easy, and two round LED lights light the cooktop.',
    sizes: '60 cm', visual: { form: 'pyramid', glassPanels: 0, width: 60 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Baffle filter'], ['Controls', 'Push button (3 speed)'], ['Motor power', '90 W'], ['Housing and blower', 'Plastic'], ['Lighting', 'Round LED lights (2)']],
  }),
  chimney({
    slug: 'aerixa-chetak-chimney', name: 'CHETAK (BLDC)', tagline: 'Unrivalled suction power',
    description: 'The CHETAK series is built for extraction: 1600 to 1800 m³/hr suction from an efficient 110 W BLDC motor. Hand motion and 9-speed touch control keep cooking hands-free.',
    sizes: '90 cm', visual: { form: 't', glassPanels: 0, width: 90 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '110 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-nova-chimney', name: 'NOVA AC BLDC', tagline: 'Precision multi-speed control',
    description: 'The NOVA series has a 9+1 speed touch control for precise extraction, while the top glass design and filterless technology keep maintenance easy.',
    sizes: '60, 75, 90 cm', visual: { form: 'curved', glassPanels: 1, width: 75 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Design', 'Top glass'], ['Cleaning system', 'Heat clean + heat motion'], ['Controls', 'Touch control (9+1 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (8.25 inch)'], ['Lighting', 'LED lights']],
  }),
  chimney({
    slug: 'aerixa-sonic-chimney', name: 'SONIC (BLDC)', tagline: 'High-speed extraction',
    description: 'Built for intensive cooking, the SONIC series delivers 1600 to 1800 m³/hr suction. A 130 W BLDC motor and hand motion sensors give hands-free ventilation for large kitchens.',
    sizes: '90 cm', visual: { form: 't', glassPanels: 0, width: 90 },
    specs: [['Finish', 'Matt black'], ['Filter type', 'Filterless'], ['Suction power', '1600-1800 m³/hr'], ['Cleaning system', 'Heat clean + hand motion'], ['Controls', 'Touch control (9 speed)'], ['Motor power', '130 W'], ['Housing and blower', 'Metal (9.5 inch)'], ['Lighting', 'LED lights']],
  }),

  aerixa('aerixa-brass-hob', 'Aerixa Brass Hob', 'hobs', 'Precision flame control',
    'Heavy-duty cast iron pan supports and forged brass burners give an even, high-intensity flame for searing, simmering and everything in between.',
    { kind: 'hob', burners: 4, support: 'square' },
    [['Burner material', '100% forged brass'], ['Ignition', 'Auto-electric ignition'], ['Top surface', '8 mm toughened glass'], ['Pan supports', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),
  aerixa('aerixa-premium-4-burner-hob', 'Aerixa Premium 4-Burner Hob', 'hobs', 'Spacious and powerful',
    'Four forged brass burners give exact temperature control. The tempered glass surface resists thermal shock, so it is safe as well as good to look at.',
    { kind: 'hob', burners: 4, support: 'ring' },
    [['Burners', '4 forged brass burners'], ['Top surface', '8 mm toughened glass'], ['Ignition', 'Auto-electric'], ['Pan support', 'Heavy cast iron'], ['Safety', 'Flame failure device (FFD)']]),

  aerixa('aerixa-lumina-induction', 'LUMINA Induction', 'induction', 'Instant, safe, efficient',
    'The LUMINA cooktop heats fast and uses energy well. Its micro-crystal glass is scratch-resistant and easy to clean, and the touch panel gives exact control over temperature.',
    { kind: 'induction' },
    [['Power', '2000 W fast boil'], ['Surface', 'A-grade micro-crystal glass'], ['Controls', 'Feather touch panel'], ['Safety', 'Auto pan detection'], ['Cooking modes', '8 preset Indian menus']]),

  aerixa('aerixa-aether-geyser', 'AETHER Geyser', 'geysers', 'Rapid, safe, efficient',
    'The AETHER series gives instant, consistent hot water with a low energy footprint. A rust-proof ABS body and a quality heating element add durability and shock protection.',
    { kind: 'geyser', form: 'instant' },
    [['Capacity', '3 or 5 litres'], ['Power', '3000 W'], ['Pressure', '6.0 bar'], ['Body material', 'ABS plastic (rust proof)'], ['Safety', 'Advanced system and shock protection']], '3, 5 L'),
  aerixa('aerixa-kagu-geyser', 'KAGU Instant Geyser', 'geysers', 'Compact, powerful, reliable',
    'KAGU brings rapid heating and safety to the bathroom, with an ISI approved rust-proof inner tank, a preset thermal cutout and anti-siphon protection.',
    { kind: 'geyser', form: 'tank' },
    [['Capacity', '10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Heating element', 'High quality element'], ['Safety features', 'Thermal cutout and anti-siphon'], ['Certification', 'ISI approved']], '10, 15, 25 L'),
  aerixa('aerixa-kepa-geyser', 'KEPA Storage Geyser', 'geysers', 'Enduring warmth',
    'Designed for families, KEPA has PUF insulation for longer heat retention. With 8-bar pressure compatibility and a multi-function safety valve, it suits high-rise apartments.',
    { kind: 'geyser', form: 'diamond' },
    [['Capacity', '5, 10, 15 or 25 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Insulation', 'PUF insulation'], ['Safety', 'Multi-function valve and thermostat']], '5, 10, 15, 25 L'),
  aerixa('aerixa-lumira-geyser', 'LUMIRA Storage Geyser', 'geysers', 'Smart choice, sustainable tomorrow',
    'LUMIRA combines a rust-proof inner tank, energy-efficient heating and a precise thermostat for safe, reliable hot water for any family size.',
    { kind: 'geyser', form: 'tank' },
    [['Capacity', '3, 5 or 10 litres'], ['Power', '2000 W (230 V, 50 Hz)'], ['Pressure', '8 bar compatible'], ['Features', 'PUF insulation and LED indicators'], ['Safety', 'Multi-function valve and fire retardant cord']], '3, 5, 10 L'),
  aerixa('aerixa-oya-geyser', 'OYA Instant Geyser', 'geysers', 'Built to last, safe and reliable',
    'OYA heats water instantly. Its compact, rust-proof and anti-corrosion body keeps maintenance low and runs efficiently for years.',
    { kind: 'geyser', form: 'instant' },
    [['Capacity', '3 or 5 litres'], ['Heating', 'Instant heating technology'], ['Body material', 'Rust proof and anti-corrosion'], ['Design', 'Highly compact'], ['Reliability', 'Low maintenance and safe']], '3, 5 L'),
  aerixa('aerixa-osmos-geyser', 'OSMOS Storage Geyser', 'geysers', 'Stainless steel durability',
    'OSMOS is built around a stainless steel tank for a long life. Multi-safety protection and a quality heating element give an efficient, secure hot water supply.',
    { kind: 'geyser', form: 'cylinder' },
    [['Capacity', '5, 10, 15 or 25 litres'], ['Tank material', 'Stainless steel'], ['Heating element', 'High quality element'], ['Safety', 'Multi safety protection'], ['Efficiency', 'Energy efficient']], '5, 10, 15, 25 L'),

  aerixa('aerixa-air-fryer', 'AERIXA Air Fryer', 'small-appliances', 'Crisp without the guilt',
    'Fried food with up to 90% less oil. Rapid air circulation gives an even golden crisp, with a digital touch panel and an easy-to-clean non-stick basket.',
    { kind: 'airfryer' },
    [['Capacity', '5.5 litres'], ['Technology', '360° rapid air circulation'], ['Controls', 'Digital touch panel'], ['Programs', '8 preset cooking modes'], ['Temperature', 'Up to 200°C']]),
]

export const getProduct = (slug: string) => products.find(p => p.slug === slug)
export const productsIn = (c: CategorySlug) => products.filter(p => p.category === c)
