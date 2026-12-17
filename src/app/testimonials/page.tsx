import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/shared/section'
import { CtaBand } from '@/components/shared/cta-band'
import { TestimonialGrid } from '@/components/shared/testimonial-grid'

export const metadata: Metadata = { alternates: { canonical: '/testimonials' },
  title: 'Customer stories',
  description: 'What customers say about buying and fitting at Bharat Volt.',
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader title="Customer stories" lead="A few words from homes we have fitted" />
      <Section><TestimonialGrid /></Section>
      <CtaBand title="Bought from us before" lead="Send us a line on WhatsApp about how it is working. With your permission we may add it here." />
    </>
  )
}
