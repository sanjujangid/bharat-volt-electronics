import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, Section, SectionHeader } from '@/components/shared/section'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { Reveal } from '@/components/shared/reveal'
import { CtaBand } from '@/components/shared/cta-band'
import { services } from '@/content/site-content'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { alternates: { canonical: '/services' },
  title: 'RO service and chimney fitting at home',
  description: 'Aerixa and RO service plans at ₹2,999 a year, RO rental from ₹399 a month, chimney installation and cleaning, RO installation and service, cooler repair and electrical fittings at home.',
}

const STEPS = [
  { n: '01', title: 'Send an enquiry', body: 'Tell us the product and your area on WhatsApp. A photo of the wall or the old unit helps.' },
  { n: '02', title: 'Site check', body: 'For chimneys we check the wall, the duct path to the outside and the power point before fitting.' },
  { n: '03', title: 'Fitting', body: 'Our technician installs, tests the unit with you and shows how to clean it.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Fitting and service at home"
        lead="Our technicians install what we sell, and service chimneys, RO purifiers and coolers bought elsewhere too"
      >
        <div className="pt-2"><EnquireButton size="lg" product="Home service">Book a visit</EnquireButton></div>
      </PageHeader>

      <Section id="plans" className="scroll-mt-16">
        <SectionHeader
          className="mb-0"
          title="Service plans"
          lead="Fixed-price plans for RO and Aerixa"
          action={<Button asChild variant="outline"><Link href="/pricing">See pricing</Link></Button>}
        />
      </Section>

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-xl border bg-card p-6">
                <div className="space-y-2">
                  <h2 className="text-lg">{s.title}</h2>
                  <p className="text-soft-foreground">{s.detail}</p>
                </div>
                <EnquireButton variant="link" className="tap h-auto justify-start p-0" product={s.title}>Book this</EnquireButton>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t bg-card">
        <SectionHeader title="How a fitting works" />
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map(s => (
            <li key={s.n} className="space-y-2 border-t pt-6">
              <span className="font-mono text-sm text-primary">{s.n}</span>
              <h3 className="text-lg">{s.title}</h3>
              <p className="text-soft-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand title="Need a technician this week?" lead="Send the product and your area. We reply with the earliest slot." />
    </>
  )
}
