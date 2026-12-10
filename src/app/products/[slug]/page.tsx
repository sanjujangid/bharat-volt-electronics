import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, MessageCircle } from 'lucide-react'
import { Section, SectionHeader } from '@/components/section'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/motion/reveal'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { PriceOnEnquiry, ProductCard } from '@/components/product/product-card'
import { ProductViewer } from '@/components/product/product-viewer'
import { brandMeta, categories, getProduct, productEyebrow, products, RO_COMMON_SPECS } from '@/content/products'
import { whatsappUrl } from '@/lib/enquiry/enquiry'
import { site } from '@/config/site'

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return {
    title: p.name,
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
  const knowMore = whatsappUrl(site.whatsapp, `Hi Bharat Volt, I would like to know the price and details of the ${p.name}.`)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.series ?? p.brand },
    image: `${site.url}${p.image}`,
    description: p.description,
    offers: { '@type': 'Offer', availability: 'https://schema.org/InStoreOnly' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="border-b bg-card">
        <div className="container-page pb-16 pt-6 md:pb-20">
          <Link href={`/products?category=${p.category}`} className="tap mb-8 inline-flex items-center gap-1 text-sm text-soft-foreground hover:text-foreground">
            <ChevronLeft className="size-4" strokeWidth={1.5} /> {category.name}
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <Reveal>
              <ProductViewer p={p} />
            </Reveal>

            <Reveal delay={0.06} className="space-y-6">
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
              <div className="flex flex-col gap-2 sm:flex-row">
                <EnquireButton size="lg" product={p.name} className="sm:flex-1">Ask price on WhatsApp</EnquireButton>
                <Button asChild size="lg" variant="outline" className="sm:flex-1">
                  <a href={knowMore} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.5} /> Know more on WhatsApp
                  </a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                We share today&apos;s price and stock on WhatsApp before you pay.
                {p.category === 'chimneys' && ' Fitting is free inside Jaipur.'}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {isRO && p.features && (
        <Section className="border-b">
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {p.features.map((f, i) => (
              <Reveal key={f} delay={i * 0.04}>
                <li className="flex items-baseline gap-4 border-t pt-5">
                  <span className="font-mono text-sm text-copper tabular">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[24px] leading-tight tracking-[-0.02em] md:text-[30px]">{f}</span>
                </li>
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
                  Sediment and carbon filters last about 4,500–6,000 litres (6–12 months), the RO membrane about 6,000–9,000 litres (1–2 years), depending on your water. The ₹3,000 annual plan covers the yearly filter change; or rent this purifier from ₹500 a month.
                </p>
                <Link href="/ro#plans" className="tap inline-flex text-sm text-primary hover:underline">See the plans</Link>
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
