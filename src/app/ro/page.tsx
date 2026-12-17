import type { Metadata } from 'next'
import { Section, SectionHeader } from '@/components/shared/section'
import { Reveal } from '@/components/shared/reveal'
import { CtaBand } from '@/components/shared/cta-band'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { ColourPhoto } from '@/components/features/ro/colour-photo'
import { Lineup } from '@/components/features/ro/lineup'
import { PlanCards } from '@/components/features/ro/plan-cards'
import { InsidePurifier } from '@/components/features/inside/inside-purifier'
import { getProduct } from '@/content/products'
import { roServices } from '@/content/site-content'

export const metadata: Metadata = { alternates: { canonical: '/ro' },
  title: 'RO purifier on rent, sale and service',
  description: 'Seven RO purifiers with Copper, Alkaline and Zinc stages to buy or rent from ₹399 a month, a ₹2,999 annual service plan with parts, and RO service for every brand.',
}

const STEPS = [
  { n: '01', title: 'Tell us the purifier and the problem', body: 'Send the brand, model and what is wrong on WhatsApp, or ask for a water test if you are buying.' },
  { n: '02', title: 'A technician visits', body: 'We check TDS, flow and filters at home and tell you what needs changing before we touch anything.' },
  { n: '03', title: 'Fixed, tested, shown', body: 'We fit the parts, test the output TDS in front of you and hand back the old filters.' },
]

const HERO = getProduct('aqua-grand-plus')!

export default function ROPage() {
  return (
    <>
      <section className="border-b bg-card">
        <div className="container-page grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-6">
            <p className="font-mono text-sm text-muted-foreground">RO sale, rental and service</p>
            <h1 className="text-[36px] leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
              Clean water at home, and someone to call when it changes
            </h1>
            <p className="max-w-[34rem] text-lg text-soft-foreground">
              Seven purifiers with 7 to 9 stages, including Copper, Alkaline and Zinc. Buy one, rent one from ₹399 a month, or put any RO on our ₹2,999 annual plan.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EnquireButton size="lg" product="RO purifier">Ask purifier prices</EnquireButton>
              <EnquireButton size="lg" variant="outline" product="RO service">Book an RO service</EnquireButton>
            </div>
          </div>
          <ColourPhoto p={HERO} sizes="(min-width: 1024px) 50vw, 100vw" priority className="aspect-square" />
        </div>
      </section>

      <Section id="lineup" className="scroll-mt-16">
        <SectionHeader title="Purifiers we sell and rent" lead="Seven models, fitted and serviced by the shop that sold them" />
        <Lineup />
      </Section>

      <InsidePurifier />

      <Section id="plans" className="scroll-mt-16">
        <SectionHeader title="Plans" lead="Rent a purifier, or cover the one you have" />
        <PlanCards slugs={['ro-rental', 'ro-annual']} />
      </Section>

      <Section className="border-y bg-card">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            className="mb-0 block"
            title="RO service for any brand"
            lead="We service the purifier you already have, whichever company made it"
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
            {roServices.map(s => (
              <li key={s.title} className="space-y-1 bg-card p-5">
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-soft-foreground">{s.detail}</p>
              </li>
            ))}
            <li className="flex items-center bg-card p-5">
              <EnquireButton variant="link" className="tap h-auto p-0" product="RO service">Book a visit</EnquireButton>
            </li>
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeader title="How a service visit works" />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 0.05} className="space-y-2 border-t pt-6">
              <p className="font-mono text-sm text-copper">{s.n}</p>
              <h3 className="text-lg">{s.title}</h3>
              <p className="text-soft-foreground">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CtaBand title="Water tasting different?" lead="Send the purifier brand and what changed on WhatsApp. We reply with a visit slot." />
    </>
  )
}
