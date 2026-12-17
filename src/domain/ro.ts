/** Pure helpers for the RO pages, kept out of client components so they can be tested */
import type { Colour, Product } from '@/content/products'
import type { Plan } from '@/content/plans'
import { getProduct } from '../content/products.ts'

/** Colours that have a photo, so a swatch can swap to it */
export const switchableColours = (p: Product): Colour[] => p.colours?.filter(c => c.image) ?? []

/** Colours the model comes in but that we have no photo of, listed as text; an out-of-stock one says so */
export const otherColours = (p: Product): string[] =>
  p.colours?.filter(c => !c.image).map(c => (c.status === 'out-of-stock' ? `${c.label} (out of stock)` : c.label)) ?? []

/** Product name for the WhatsApp message; names the colour only when the visitor had a choice */
export function enquiryLabel(p: Product, colour?: Colour): string {
  return colour && switchableColours(p).length > 1 ? `${p.name} (${colour.label})` : p.name
}

/** WhatsApp text for the "Know more" button, with the same colour rule as enquiryLabel */
export const knowMoreMessage = (p: Product, colour?: Colour): string =>
  `Hi Bharat Volt, I would like to know the price and details of the ${enquiryLabel(p, colour)}.`

/** Index within switchableColours of the colour a page opens on: the first in stock, else 0. Matches defaultImage in stock.ts. */
export function defaultColourIndex(p: Product): number {
  const i = switchableColours(p).findIndex(c => c.status === 'in-stock')
  return i < 0 ? 0 : i
}

/** The stock label and back-in-stock button for the product page, or null when the chosen colour can be bought */
export function stockNotice(p: Product, colour?: Colour): { label: string; button: string; message: string } | null {
  if (p.stock === 'out-of-stock') {
    return { label: 'Out of stock right now', button: "Ask when it's back", message: `Hi Bharat Volt, please tell me when the ${p.name} is back in stock.` }
  }
  if (colour?.status === 'out-of-stock') {
    const c = colour.label
    return { label: `${c} is out of stock right now`, button: `Ask when ${c} is back`, message: `Hi Bharat Volt, please tell me when the ${p.name} (${c}) is back in stock.` }
  }
  return null
}

export const planEnquiryLabel = (plan: Plan): string => `${plan.name} (${plan.price}${plan.period})`

/** The spec band's stats, from the owner's common specs; index 0 is the hero stat */
export const specStats = (): { value: string; unit: string; label: string }[] => [
  { value: '7–9', unit: 'stages', label: 'Purification stages' },
  { value: '12–15', unit: 'L/hr', label: 'Purification rate' },
  { value: '2,500', unit: 'ppm', label: 'Max input TDS' },
  { value: '10–15', unit: 'L', label: 'Storage tank' },
  { value: '24–36', unit: 'W', label: 'Power use' },
  { value: '1', unit: 'year', label: 'Comprehensive warranty' },
]


/** The Home hero's three models (back left, back right, front), each on its default colour photo */
export const heroModels = (): { slug: string; name: string; image: string }[] =>
  ['aquatica', 'atlas', 'brio'].map(slug => {
    const p = getProduct(slug)!
    return { slug, name: p.name, image: p.image }
  })

/** Hero order is [left, right, front]: the picked model comes to the front and the old front takes its place */
export function rotateHero<T>(order: T[], front: T): T[] {
  const i = order.indexOf(front)
  const last = order.length - 1
  if (i < 0 || i === last) return order
  const next = [...order]
  ;[next[i], next[last]] = [next[last], next[i]]
  return next
}
