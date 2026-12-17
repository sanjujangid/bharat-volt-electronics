import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/section'
import { PlanCards } from '@/components/ro/plan-cards'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { FaqList } from '@/components/blocks'
import { faqsByQuestion } from '@/content/site-content'
import { site } from '@/config/site'
import { faqJsonLd, jsonLdHtml, rentalJsonLd } from '@/lib/seo'
import { cityPages } from '@/lib/cities'
import Link from 'next/link'

export const metadata: Metadata = { alternates: { canonical: '/pricing' },
  title: 'RO rental price: from ₹399 a month, ₹1,999 deposit',
  description: 'RO rental at ₹399 a month on a 12-month plan or ₹499 a month with a 3-month minimum, ₹1,999 refundable deposit, RO annual service with parts at ₹2,999 a year, and the Aerixa service plan at ₹2,999 a year, all including GST. Purifier prices on WhatsApp the same day you ask.',
}

const PLAN_QUESTIONS = faqsByQuestion(['How does the RO rental work?', 'Should I rent or buy an RO purifier?', 'How much does RO service cost?', 'Why are purifier prices not shown?'])

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml([rentalJsonLd(site.url), faqJsonLd(PLAN_QUESTIONS)]) }} />
      <PageHeader
        title="Pricing"
        lead="Our plans have fixed prices. Purifier prices change with stock and offers, so we send today's price on WhatsApp, the same day you ask."
      >
        <p className="text-sm text-muted-foreground">
          {'The same plan prices in '}
          {cityPages().map((c, i, all) => (
            <span key={c.slug}>
              <Link href={`/ro-on-rent/${c.slug}`} className="underline decoration-foreground/20 underline-offset-4 hover:text-foreground hover:decoration-foreground">{c.name}</Link>
              {i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : '.'}
            </span>
          ))}
        </p>
      </PageHeader>

      <Section>
        {/* from lg the three plans share one row: headings on row 1, cards on row 2 (subgrid keeps both level) */}
        <div className="grid gap-x-4 gap-y-12 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:gap-y-0">
          <div id="ro" className="scroll-mt-16 lg:col-span-2 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
            <h2 className="mb-8 text-[28px] md:text-[34px] lg:self-end">RO purifiers</h2>
            <PlanCards slugs={['ro-rental', 'ro-annual']} />
          </div>
          <div id="aerixa" className="scroll-mt-16 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
            <h2 className="mb-8 text-[28px] md:text-[34px] lg:self-end">Aerixa kitchen appliances</h2>
            <PlanCards slugs={['aerixa-annual']} />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          <EnquireButton size="lg" product="RO purifier price">Ask today&apos;s purifier price</EnquireButton>
        </div>
      </Section>

      <Section className="border-t bg-card">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[28px] md:text-[34px]">Questions about plans</h2>
          <FaqList items={PLAN_QUESTIONS} />
        </div>
      </Section>
    </>
  )
}
