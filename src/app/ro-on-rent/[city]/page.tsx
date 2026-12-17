import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin } from 'lucide-react'
import { PageHeader, Section } from '@/components/section'
import { PlanCards } from '@/components/ro/plan-cards'
import { FaqList } from '@/components/blocks'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { site, addressOneLine, mapsUrl, branchOneLine, branchMapsUrl } from '@/config/site'
import { PLANS } from '@/content/plans'
import { faqsByQuestion } from '@/content/site-content'
import { cityBySlug, cityPages, type CityPage } from '@/lib/cities'
import { breadcrumbJsonLd, faqJsonLd, jsonLdHtml, rentalJsonLd } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return cityPages().map(c => ({ city: c.slug }))
}

const rental = PLANS.find(p => p.slug === 'ro-rental')!
const low = `${rental.commitment!.price} a month ${rental.commitment!.term}`
const high = `${rental.price} a month with a minimum of 3 months`

function cityFaqs(c: CityPage) {
  return [
    {
      q: `How much is RO on rent in ${c.name}?`,
      a: `${low}, or ${high}, both including GST. Both have a ${rental.note}. The price is the same in every city we cover.`,
    },
    {
      q: 'What does the rental include?',
      a: `The purifier fitted at your home in ${c.name}, plus service visits and filter changes while you rent. The deposit is refunded when the purifier is returned. Damage from misuse or tampering is not covered.`,
    },
    ...faqsByQuestion(['Should I rent or buy an RO purifier?', 'How much does RO service cost?']),
  ]
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const c = cityBySlug((await params).city)
  if (!c) return {}
  return {
    title: `RO on rent in ${c.name} from ${rental.commitment!.price}/month`,
    description: `Rent an RO water purifier in ${c.name} for ${low} or ${high}, including GST. ${rental.note}; fitting, service and filter changes included.`,
    alternates: { canonical: `/ro-on-rent/${c.slug}` },
  }
}

export default async function CityRentalPage({ params }: { params: Promise<{ city: string }> }) {
  const c = cityBySlug((await params).city)
  if (!c) notFound()

  const faqs = cityFaqs(c)
  const store = c.store === 'jaipur'
    ? { name: 'Jaipur store', line: addressOneLine, maps: mapsUrl }
    : { name: 'Vasai-Virar branch', line: branchOneLine, maps: branchMapsUrl }
  const others = cityPages().filter(x => x.slug !== c.slug)
  const jsonLd = [
    rentalJsonLd(site.url, c.name),
    breadcrumbJsonLd(site.url, [
      { name: 'Home', path: '' },
      { name: 'Pricing', path: '/pricing' },
      { name: `RO on rent in ${c.name}`, path: `/ro-on-rent/${c.slug}` },
    ]),
    faqJsonLd(faqs),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <PageHeader
        title={`RO on rent in ${c.name}`}
        lead={`${low}, or ${high}. Our technicians fit the purifier, service it and change the filters while you rent.`}
      >
        <EnquireButton size="pill" product={`RO rental in ${c.name}`}>Ask about RO on rent</EnquireButton>
      </PageHeader>

      <Section>
        <PlanCards slugs={['ro-rental', 'ro-annual']} />
      </Section>

      <Section className="border-t bg-card">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[28px] md:text-[34px]">Who fits and services it</h2>
          <div className="space-y-4 text-soft-foreground">
            <p>
              {`Fitting and service in ${c.name} are booked through our ${store.name}. We check your water TDS before fitting, so you know the purifier suits your supply.`}
            </p>
            <a href={store.maps} target="_blank" rel="noopener noreferrer" className="tap inline-flex items-start gap-2 text-foreground hover:text-primary">
              <MapPin className="mt-0.5 size-4 shrink-0 text-copper" strokeWidth={1.5} aria-hidden="true" />
              {store.line}
            </a>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[28px] md:text-[34px]">{`Questions about RO on rent in ${c.name}`}</h2>
          <FaqList items={faqs} />
        </div>
        <p className="mt-12 text-sm text-soft-foreground">
          {'RO on rent in other cities: '}
          {others.map((o, i) => (
            <span key={o.slug}>
              <Link href={`/ro-on-rent/${o.slug}`} className="underline decoration-foreground/20 underline-offset-4 hover:text-foreground hover:decoration-foreground">{o.name}</Link>
              {i < others.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      </Section>
    </>
  )
}
