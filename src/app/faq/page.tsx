import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/section'
import { CtaBand, FaqList } from '@/components/blocks'
import { faqs } from '@/content/site-content'
import { faqJsonLd, jsonLdHtml } from '@/lib/seo'

export const metadata: Metadata = { alternates: { canonical: '/faq' },
  title: 'Questions',
  description: 'RO rental prices, rent or buy, RO service cost, delivery, fitting and warranty at Bharat Volt.',
}

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(faqs)) }} />
      <PageHeader title="Questions" lead="How buying, renting, fitting and warranty work" />
      <Section>
        <div className="max-w-3xl"><FaqList /></div>
      </Section>
      <CtaBand title="Question not here?" lead="Ask on WhatsApp and we reply during shop hours" />
    </>
  )
}
