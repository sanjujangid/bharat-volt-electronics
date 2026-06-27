import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bharatvolt.com'

const staticRoutes = [
  { path: '/', priority: 1.0, changeFreq: 'daily' as const },
  { path: '/products', priority: 0.9, changeFreq: 'daily' as const },
  { path: '/categories', priority: 0.9, changeFreq: 'weekly' as const },
  { path: '/categories/chimneys', priority: 0.85, changeFreq: 'weekly' as const },
  { path: '/categories/ro', priority: 0.85, changeFreq: 'weekly' as const },
  // { path: '/categories/solar', priority: 0.85, changeFreq: 'weekly' as const },
  { path: '/categories/gadgets', priority: 0.85, changeFreq: 'weekly' as const },
  { path: '/categories/lighting', priority: 0.85, changeFreq: 'weekly' as const },
  { path: '/about', priority: 0.7, changeFreq: 'monthly' as const },
  { path: '/contact', priority: 0.8, changeFreq: 'monthly' as const },
  { path: '/blog', priority: 0.8, changeFreq: 'weekly' as const },
  { path: '/shipping', priority: 0.6, changeFreq: 'monthly' as const },
  { path: '/returns', priority: 0.6, changeFreq: 'monthly' as const },
  { path: '/warranty', priority: 0.6, changeFreq: 'monthly' as const },
  { path: '/faq', priority: 0.7, changeFreq: 'monthly' as const },
  { path: '/careers', priority: 0.5, changeFreq: 'weekly' as const },
  { path: '/privacy', priority: 0.3, changeFreq: 'yearly' as const },
  { path: '/terms', priority: 0.3, changeFreq: 'yearly' as const },
  { path: '/refund', priority: 0.4, changeFreq: 'monthly' as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map(route => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }))
}
