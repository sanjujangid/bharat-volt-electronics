import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/section'
import { CtaBand, FaqList } from '@/components/blocks'
import { faqs } from '@/content/site-content'

export const metadata: Metadata = {
  title: 'Questions',
  description: 'How buying, delivery, fitting and warranty work at Bharat Volt, Jaipur.',
}

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <PageHeader title="Questions" lead="How buying, delivery, fitting and warranty work" />
      <Section>
        <div className="max-w-3xl"><FaqList /></div>
      </Section>
      <CtaBand title="Question not here" lead="Ask on WhatsApp and we reply during shop hours." />
    </>
  )
}
