import type { Product } from '@/content/products'

/**
 * schema.org Product for a model page. RO series names are not brands, so RO
 * models carry no brand; prices are on enquiry, so there is no Offer (one
 * without a price is flagged invalid by search engines).
 */
export function productJsonLd(p: Product, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    ...(p.brand === 'RO' ? {} : { brand: { '@type': 'Brand', name: p.brand } }),
    image: `${siteUrl}${p.image}`,
    description: p.description,
  } as { [k: string]: unknown; brand?: { '@type': 'Brand'; name: string }; offers?: unknown }
}
