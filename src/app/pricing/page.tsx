import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/section'
import { PlanCards } from '@/components/ro/plan-cards'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { FaqList } from '@/components/blocks'
import { faqsByQuestion } from '@/content/site-content'
import { coverageList } from '@/config/site'

export const metadata: Metadata = {
  title: 'Pricing: RO rental and service plans',
  description: 'RO rental at ₹500 a month, RO annual service with parts at ₹3,000 a year, and the Aerixa service plan at ₹3,000 a year. Purifier prices on WhatsApp the same day you ask.',
}

const PLAN_QUESTIONS = faqsByQuestion(['Why are purifier prices not shown?', 'How does the RO rental work?'])

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Pricing"
        lead="Our plans have fixed prices. Purifier prices change with stock and offers, so we send today's price on WhatsApp, the same day you ask."
      >
        <p className="text-sm text-muted-foreground">{`The same plan prices in ${coverageList}.`}</p>
      </PageHeader>

      <Section id="ro" className="scroll-mt-16">
        <h2 className="mb-8 text-[28px] md:text-[34px]">RO purifiers</h2>
        <PlanCards slugs={['ro-rental', 'ro-annual']} />
      </Section>

      <Section id="aerixa" className="scroll-mt-16 pt-0 md:pt-0">
        <h2 className="mb-8 text-[28px] md:text-[34px]">Aerixa kitchen appliances</h2>
        <PlanCards slugs={['aerixa-annual']} />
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
