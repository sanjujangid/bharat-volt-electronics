import type { MetadataRoute } from 'next'
import { site } from '@/config/site'
import { products } from '@/content/products'
import { posts } from '@/content/site-content'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/ro', '/products', '/services', '/pricing', '/about', '/contact', '/join', '/faq', '/testimonials', '/blog', '/warranty', '/privacy', '/terms']
  return [
    ...pages.map(p => ({ url: `${site.url}${p}` })),
    ...products.map(p => ({ url: `${site.url}/products/${p.slug}` })),
    ...posts.map(p => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ]
}
