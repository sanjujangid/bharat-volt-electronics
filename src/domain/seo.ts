import { site } from '../config/site.ts'
import { PLANS } from '../content/plans.ts'
import type { Product } from '../content/products.ts'

/** Structured data for search engines and AI answers. Every value comes from site config or the plans. */

export type Json = Record<string, unknown>

/** "₹1,999" → "1999" */
export const amount = (price: string): string => price.replace(/\D/g, '')

type Place = { line1: string; line2: string; city: string; state: string; pincode: string }
const postal = (a: Place) => ({
  '@type': 'PostalAddress',
  streetAddress: `${a.line1}, ${a.line2}`,
  addressLocality: a.city,
  addressRegion: a.state,
  postalCode: a.pincode,
  addressCountry: 'IN',
})

const hours = site.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.opens, closes: h.closes }))
const cities = site.coverage.map(name => ({ '@type': 'City', name }))

/** The business and both stores, for every page */
export function businessJsonLd(url: string): Json {
  const org = `${url}/#org`
  const store = (id: string, name: string, address: Place) => ({
    '@type': 'Store',
    '@id': `${url}/#${id}`,
    name,
    url,
    telephone: site.phone,
    address: postal(address),
    openingHoursSpecification: hours,
    parentOrganization: { '@id': org },
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: site.name,
        legalName: site.legalName,
        url,
        logo: `${url}/apple-icon.png`,
        telephone: site.phone,
        areaServed: cities,
        ...(site.social.length ? { sameAs: site.social } : {}),
      },
      store('jaipur', `${site.name}, Jaipur`, site.address),
      store('vasai-virar', `${site.name}, Vasai-Virar`, site.branch),
    ],
  }
}

/** The RO rental as a service with its two monthly prices; one city narrows the area served */
export function rentalJsonLd(url: string, city?: string): Json {
  const plan = PLANS.find(p => p.slug === 'ro-rental')!
  const offer = (price: string, description: string) => ({
    '@type': 'Offer',
    price: amount(price),
    priceCurrency: 'INR',
    description,
    priceSpecification: { '@type': 'UnitPriceSpecification', price: amount(price), priceCurrency: 'INR', unitCode: 'MON', valueAddedTaxIncluded: !!plan.gstIncluded },
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'RO water purifier rental',
    name: city ? `RO on rent in ${city}` : plan.name,
    description: plan.line,
    provider: { '@id': `${url}/#org` },
    areaServed: city ? { '@type': 'City', name: city } : cities,
    offers: [
      offer(plan.price, `Minimum 3 months, ${plan.note}`),
      offer(plan.commitment!.price, `12-month plan, ${plan.note}`),
    ],
  }
}

export function breadcrumbJsonLd(url: string, items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${url}${it.path || '/'}` })),
  }
}

export function faqJsonLd(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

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

/** Safe to put inside a <script> tag */
export const jsonLdHtml = (data: Json | Json[]): string => JSON.stringify(data).replace(/</g, '\\u003c')
