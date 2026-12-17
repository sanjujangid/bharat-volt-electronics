import { jsonLdHtml, type Json } from '@/domain/seo'

/** Structured data for search engines, as a script tag that cannot break out of itself */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />
}
