import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, Section } from '@/components/shared/section'
import { ProductCard } from '@/components/features/product/product-card'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { categories, products, showroomRange, type CategorySlug } from '@/content/products'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { alternates: { canonical: '/products' },
  title: 'Products',
  description: 'Seven RO purifiers to buy or rent, and the full Aerixa range: chimneys, hobs, induction, geysers and air fryer. Ask the price on WhatsApp.',
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const active = categories.find(c => c.slug === category)?.slug as CategorySlug | undefined
  const list = active ? products.filter(p => p.category === active) : products

  const filters = [{ slug: undefined, name: 'All', count: products.length }, ...categories.map(c => ({
    slug: c.slug, name: c.name, count: products.filter(p => p.category === c.slug).length,
  }))]

  return (
    <>
      <PageHeader
        title="Products"
        lead="Seven RO purifiers we sell, rent and service, and the Aerixa range as an authorised dealer. Prices change with stock, so we share them on WhatsApp."
      />
      <Section className="pt-10 md:pt-12">
        <nav aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
          {filters.map(f => {
            const on = f.slug === active
            return (
              <Link
                key={f.name}
                href={f.slug ? `/products?category=${f.slug}` : '/products'}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'inline-flex h-11 items-center gap-2 rounded-lg border px-4 text-sm transition-colors duration-150',
                  on ? 'border-foreground bg-foreground text-background' : 'bg-card text-soft-foreground hover:text-foreground',
                )}
              >
                {f.name}
                <span className={cn('font-mono text-xs tabular', on ? 'text-background/60' : 'text-muted-foreground')}>{f.count}</span>
              </Link>
            )
          })}
        </nav>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border bg-card p-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="font-medium">Looking for something else?</p>
            <p className="text-sm text-soft-foreground">The showroom also stocks {showroomRange.join(', ').toLowerCase()}.</p>
          </div>
          <EnquireButton variant="outline" product="Showroom range">Ask about stock</EnquireButton>
        </div>
      </Section>
    </>
  )
}
