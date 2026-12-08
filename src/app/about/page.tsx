import type { Metadata } from 'next'
import { PageHeader, Section, SectionHeader } from '@/components/section'
import { CtaBand, VisitCard } from '@/components/blocks'
import { Reveal } from '@/components/motion/reveal'

export const metadata: Metadata = {
  title: 'About',
  description: 'Bharat Volt is an appliance showroom in Jhotwara, Jaipur, selling Aerixa kitchen chimneys and gas stoves with fitting at home.',
}

const VALUES = [
  { title: 'Advice that fits the kitchen', body: 'We ask about your stove, wall and cooking before suggesting a model, and we will say when a cheaper one is enough.' },
  { title: 'Prices in the open', body: 'Every listed product shows its price and MRP. What you see here is what we quote, unless the brand revises it.' },
  { title: 'We stay after the sale', body: 'The same shop that sold the product fits it, services it and helps with warranty claims.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="An appliance shop in Jhotwara"
        lead="Bharat Volt sells and fits kitchen chimneys and gas stoves for homes in Jaipur, and services the appliances that keep a kitchen running."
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
