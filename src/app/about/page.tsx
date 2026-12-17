import type { Metadata } from 'next'
import { PageHeader, Section, SectionHeader } from '@/components/shared/section'
import { CtaBand } from '@/components/shared/cta-band'
import { VisitCard } from '@/components/shared/visit-card'
import { Reveal } from '@/components/shared/reveal'
import { RegistrationBadges } from '@/components/shared/registration-badges'
import { coverageList } from '@/config/site'

export const metadata: Metadata = { alternates: { canonical: '/about' },
  title: 'About',
  description: 'Bharat Volt sells, fits and services RO purifiers, started in Jaipur and now in the Mumbai area too, and is an authorised Aerixa dealer. GST and MSME (Udyam) registered.',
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
        title="Started in Jaipur, growing across India"
        lead={`Bharat Volt started as an appliance shop in Jhotwara, Jaipur. Today we sell, fit and service RO purifiers and kitchen appliances in ${coverageList}, and we are building a team of technicians across India. We are also an authorised dealer for Aerixa kitchen appliances.`}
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
        <SectionHeader title="A registered business" />
        <p className="mb-6 max-w-2xl text-soft-foreground">
          Bharat Volt Electronics is a GST registered Micro enterprise under MSME (Udyam). Our registered office is in Vasai-Virar, Maharashtra. Check either number on the government site.
        </p>
        <RegistrationBadges />
      </Section>
      <Section className="pt-0 md:pt-0">
        <SectionHeader title="Visit us" />
        <VisitCard />
      </Section>
      <CtaBand title="Not sure which model fits?" lead="Send a photo of your kitchen on WhatsApp and we will suggest two or three options" />
    </>
  )
}
