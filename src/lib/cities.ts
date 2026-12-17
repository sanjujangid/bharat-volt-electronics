import { site } from '../config/site.ts'

export type CityPage = { slug: string; name: string; store: 'jaipur' | 'branch' }

/** "Navi Mumbai" → "navi-mumbai" */
export const citySlug = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** One rental page per city our technicians cover. Jaipur books through the Jaipur store, the rest through Vasai-Virar. */
export const cityPages = (): CityPage[] =>
  site.coverage.map(name => ({ slug: citySlug(name), name, store: name === site.address.city ? 'jaipur' : 'branch' }))

export const cityBySlug = (slug: string): CityPage | undefined => cityPages().find(c => c.slug === slug)
