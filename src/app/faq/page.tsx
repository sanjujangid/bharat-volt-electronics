import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/shared/section'
import { CtaBand } from '@/components/shared/cta-band'
import { FaqList } from '@/components/shared/faq-list'
import { faqs } from '@/content/site-content'
import { faqJsonLd } from '@/domain/seo'
import { JsonLd } from '@/components/shared/json-ld'

export const metadata: Metadata = { alternates: { canonical: '/faq' },
  title: 'Questions',
  description: 'RO rental prices, rent or buy, RO service cost, delivery, fitting and warranty at Bharat Volt.',
}

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="Questions" lead="How buying, renting, fitting and warranty work" />
      <Section>
        <div className="max-w-3xl"><FaqList /></div>
      </Section>
      <CtaBand title="Question not here?" lead="Ask on WhatsApp and we reply during shop hours" />
    </>
  )
}
