import { existsSync } from 'node:fs'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { Section, SectionHeader } from '@/components/section'
import { Reveal } from '@/components/motion/reveal'
import { PriceOnEnquiry, ProductCard } from '@/components/product/product-card'
import { ProductViewer } from '@/components/product/product-viewer'
import { brandMeta, categories, getProduct, productEyebrow, products, RO_COMMON_SPECS } from '@/content/products'
import { site } from '@/config/site'
import { missingColourImages } from '@/content/stock-files'
import { productJsonLd } from '@/lib/product-jsonld'
import { breadcrumbJsonLd, jsonLdHtml } from '@/lib/seo'
import { PlanCompact } from '@/components/ro/plan-cards'

export function generateStaticParams() {
  // a colour marked "real" in stock.json without its photo fails the build
  const missing = missingColourImages(products, existsSync)
  if (missing.length) throw new Error(missing.join('\n'))
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return {
    title: p.name,
    alternates: { canonical: `/products/${p.slug}` },
    description: `${p.name}: ${p.tagline}. ${brandMeta[p.brand]} Ask the price on WhatsApp.`,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug)
  if (!p) notFound()

  const category = categories.find(c => c.slug === p.category)!
  const related = products.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3)
  const isRO = p.brand === 'RO'
  const specRows = [...p.specs, ...(isRO ? RO_COMMON_SPECS.filter(c => !p.specs.some(s => s.label === c.label)) : [])]

  const jsonLd = [
    productJsonLd(p, site.url),
    breadcrumbJsonLd(site.url, [
      { name: 'Home', path: '' },
      isRO ? { name: 'RO purifiers', path: '/ro' } : { name: 'Products', path: '/products' },
      { name: p.name, path: `/products/${p.slug}` },
    ]),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <div className="border-b bg-card">
        <div className="container-page pb-16 pt-6 md:pb-20">
          <Link href={`/products?category=${p.category}`} className="tap mb-8 inline-flex items-center gap-1 text-sm text-soft-foreground hover:text-foreground">
            <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden="true" /> {category.name}
          </Link>

          <ProductViewer
            p={p}
            info={<>
              <div className="space-y-3">
                <p className="font-mono text-sm text-muted-foreground">{productEyebrow(p)}</p>
                <h1 className="text-[34px] tracking-[-0.02em] md:text-[42px]">{p.name}</h1>
                <p className="text-lg text-soft-foreground">{p.tagline}</p>
              </div>
              <PriceOnEnquiry className="font-mono text-lg" />
              <ul className="space-y-2">
                {p.specs.slice(0, 4).map(h => (
                  <li key={h.label} className="flex gap-3 text-[15px]">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span><span className="text-soft-foreground">{h.label}:</span> {h.value}</span>
                  </li>
                ))}
              </ul>
            </>}
            note={<>
              <p className="text-sm text-muted-foreground">
                We share today&apos;s price and stock on WhatsApp before you pay.
                {p.category === 'chimneys' && ' Fitting is free inside Jaipur.'}
              </p>
              {p.brand === 'Aerixa' && <PlanCompact slug="aerixa-annual" />}
            </>}
          />
        </div>
      </div>

      {isRO && p.features && (
        <Section className="border-b">
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {p.features.map((f, i) => (
              <Reveal key={f} as="li" delay={i * 0.04} className="flex items-baseline gap-4 border-t pt-5">
                <span className="font-mono text-sm text-copper tabular">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[24px] leading-tight tracking-[-0.02em] md:text-[30px]">{f}</span>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-4">
            <h2 className="text-2xl">About this model</h2>
            <p className="text-[16px] leading-relaxed text-soft-foreground">{p.description}</p>
            {isRO && (
              <div className="mt-8 space-y-3 rounded-xl border bg-card p-6">
                <h3 className="text-lg">Filter life and plans</h3>
                <p className="text-sm text-soft-foreground">
                  Sediment and carbon filters last about 4,500–6,000 litres (6–12 months), the RO membrane about 6,000–9,000 litres (1–2 years), depending on your water. The ₹2,999 annual plan covers the yearly filter change; or rent this purifier from ₹399 a month.
                </p>
                <Link href="/pricing#ro" className="tap inline-flex text-sm text-primary hover:underline">See RO pricing</Link>
              </div>
            )}
          </div>
          <div>
            <h2 className="mb-4 text-2xl">Specifications</h2>
            <dl className="overflow-hidden rounded-xl border bg-card">
              {[{ label: isRO ? 'Series' : 'Brand', value: p.series ?? p.brand }, ...specRows, { label: 'Price', value: 'On enquiry' }].map(s => (
                <div key={s.label} className="grid grid-cols-[140px_1fr] gap-4 border-t px-5 py-3 text-[15px] first:border-t-0">
                  <dt className="text-soft-foreground">{s.label}</dt>
                  <dd className="font-mono text-sm tabular">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="border-t bg-card">
          <SectionHeader title={`Other ${category.name.toLowerCase()}`} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(r => <ProductCard key={r.slug} p={r} />)}
          </div>
        </Section>
      )}
    </>
  )
}
