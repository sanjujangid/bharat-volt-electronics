/**
 * RO colours and product stock, from stock.json, which the owner edits.
 * The file is checked as it loads: a typo fails `next build`, so the live
 * site stays on the last good deploy. Runtime imports stay relative, so
 * node --test can load this module.
 */
import raw from './stock.json' with { type: 'json' }
import type { Colour } from './products.ts'

export type StockEntry = { colour: string; status: 'in-stock' | 'out-of-stock' | 'hidden'; photo: 'real' | 'none' }
export type StockFile = { ro: Record<string, StockEntry[]>; products: Record<string, 'in-stock' | 'out-of-stock'> }

const BLACK = 'oklch(0.197 0.004 286)'
const WHITE = 'oklch(0.957 0.004 106.5)'
const COPPER = 'oklch(0.69 0.135 42)'
const SILVER = 'oklch(0.8 0.004 270)'
/** Body colour, then front-panel colour, split diagonally */
const twoTone = (body: string, front: string) => `linear-gradient(135deg, ${body} 50%, ${front} 50%)`

/** Swatch colours, sampled from the makers' photos on 2026-12-12. A colour must be listed here to be used in stock.json. */
export const SWATCHES: Record<string, string> = {
  'Black': BLACK,
  'White': WHITE,
  'Grey Black': 'oklch(0.45 0.004 197)',
  'Sea Green': 'oklch(0.762 0.094 198.8)',
  'Blue': 'oklch(0.698 0.09 259.2)',
  'Black & Copper': twoTone(BLACK, COPPER),
  'Black & Silver': twoTone(BLACK, SILVER),
  'White & Copper': twoTone(WHITE, COPPER),
  'White & Silver': twoTone(WHITE, SILVER),
}

const COLOUR_STATUS = ['in-stock', 'out-of-stock', 'hidden'] as const
const PRODUCT_STATUS = ['in-stock', 'out-of-stock'] as const
const PHOTO = ['real', 'none'] as const

const fail = (msg: string): never => { throw new Error(`stock.json: ${msg}`) }
const isMap = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
function oneOf<T extends string>(where: string, v: unknown, allowed: readonly T[]): T {
  if (!allowed.includes(v as T)) fail(`${where} must be ${allowed.join(', ')}, not ${JSON.stringify(v)}`)
  return v as T
}

/** Checks the whole file; every error names the place and the bad value */
export function parseStock(input: unknown): StockFile {
  if (!isMap(input) || !isMap(input.ro) || !isMap(input.products)) return fail('expected { "ro": { … }, "products": { … } }')
  const ro: StockFile['ro'] = {}
  for (const [slug, entries] of Object.entries(input.ro)) {
    if (!Array.isArray(entries)) fail(`ro.${slug} must be a list of colours`)
    const seen = new Set<string>()
    ro[slug] = (entries as unknown[]).map((x, i) => {
      const at = `ro.${slug}[${i}]`
      if (!isMap(x)) return fail(`${at} must be { "colour", "status", "photo" }`)
      const colour = oneOf(`${at}.colour`, x.colour, Object.keys(SWATCHES))
      if (seen.has(colour)) fail(`ro.${slug} lists ${JSON.stringify(colour)} twice`)
      seen.add(colour)
      return { colour, status: oneOf(`${at}.status`, x.status, COLOUR_STATUS), photo: oneOf(`${at}.photo`, x.photo, PHOTO) }
    })
  }
  const products: StockFile['products'] = {}
  for (const [slug, v] of Object.entries(input.products)) products[slug] = oneOf(`products.${slug}`, v, PRODUCT_STATUS)
  return { ro, products }
}

/** "/products/ro/brio-white-silver.webp" for Brio in White & Silver */
export const colourImage = (slug: string, colour: string): string =>
  `/products/ro/${slug}-${colour.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.webp`

/** A model's visible colours; only those with a real photo get an image */
export function resolveColours(slug: string, entries: StockEntry[] | undefined): Colour[] {
  if (!entries) return fail(`no colours for ${slug}`)
  const colours = entries
    .filter(e => e.status !== 'hidden')
    .map(e => ({ label: e.colour, swatch: SWATCHES[e.colour], status: e.status as Colour['status'], ...(e.photo === 'real' ? { image: colourImage(slug, e.colour) } : {}) }))
  if (!colours.some(c => c.image)) fail(`${slug} has no visible colour with a photo`)
  return colours
}

/** The photo a page opens on: the first in-stock colour with a photo, else the first with a photo */
export const defaultImage = (colours: Colour[]): string =>
  (colours.find(c => c.image && c.status === 'in-stock') ?? colours.find(c => c.image))!.image!

/** Slugs in the file that are not products: ro keys must be RO models */
export const strayStockSlugs = (s: StockFile, products: { slug: string; brand: string }[]): string[] => [
  ...Object.keys(s.ro).filter(slug => !products.some(p => p.slug === slug && p.brand === 'RO')),
  ...Object.keys(s.products).filter(slug => !products.some(p => p.slug === slug)),
]

export const stock: StockFile = parseStock(raw)
