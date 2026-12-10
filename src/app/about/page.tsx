import type { Metadata } from 'next'
import { PageHeader, Section, SectionHeader } from '@/components/section'
import { CtaBand, VisitCard } from '@/components/blocks'
import { Reveal } from '@/components/motion/reveal'

export const metadata: Metadata = {
  title: 'About',
  description: 'Bharat Volt is an appliance showroom in Jhotwara, Jaipur: RO purifiers for sale and rent, RO service plans, and an authorised Aerixa dealer.',
}

const VALUES = [
  { title: 'Advice that fits the kitchen', body: 'We ask about your stove, wall and cooking before suggesting a model, and we will say when a cheaper one is enough.' },
  { title: 'Straight answers on price', body: "Ask on WhatsApp and we send today's price with GST the same day, with no visit needed to get a quote." },
  { title: 'We stay after the sale', body: 'The same shop that sold the product fits it, services it and helps with warranty claims.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="An appliance shop in Jhotwara"
        lead="Bharat Volt sells, fits and services RO purifiers for homes in Jaipur, and is an authorised dealer for Aerixa kitchen appliances."
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05} className="space-y-2 border-t pt-6">
              <h2 className="text-lg">{v.title}</h2>
              <p className="text-soft-foreground">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section className="pt-0 md:pt-0">
        <SectionHeader title="Visit us" />
        <VisitCard />
      </Section>
      <CtaBand title="Not sure which model fits" lead="Send a photo of your kitchen on WhatsApp and we will suggest two or three options." />
    </>
  )
}
