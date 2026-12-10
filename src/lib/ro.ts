/** Pure helpers for the RO pages, kept out of client components so they can be tested */
import type { Colour, Product } from '@/content/products'
import type { Plan } from '@/content/plans'

/** Colours that have a photo, so a swatch can swap to it */
export const switchableColours = (p: Product): Colour[] => p.colours?.filter(c => c.image) ?? []

/** Colours the model comes in but that we have no photo of, listed as text */
export const otherColours = (p: Product): string[] => p.colours?.filter(c => !c.image).map(c => c.label) ?? []

/** Product name for the WhatsApp message; names the colour only when the visitor had a choice */
export function enquiryLabel(p: Product, colour?: Colour): string {
  return colour && switchableColours(p).length > 1 ? `${p.name} (${colour.label})` : p.name
}

/** WhatsApp text for the "Know more" button, with the same colour rule as enquiryLabel */
export const knowMoreMessage = (p: Product, colour?: Colour): string =>
  `Hi Bharat Volt, I would like to know the price and details of the ${enquiryLabel(p, colour)}.`

export const planEnquiryLabel = (plan: Plan): string => `${plan.name} (${plan.price}${plan.period})`

/** The launch-page number tiles, from the owner's common specs */
export const glanceTiles = (): { value: string; label: string }[] => [
  { value: '7–9', label: 'purification stages' },
  { value: '12–15 L', label: 'per hour' },
  { value: '2,500', label: 'max input TDS (ppm)' },
  { value: '10–15 L', label: 'storage' },
  { value: '24–36 W', label: 'power use' },
  { value: '1 year', label: 'comprehensive warranty' },
]
