import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CalendarClock, Droplets, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { HeroLineup } from '@/components/features/home/hero-lineup'
import { AerixaStrip } from '@/components/features/home/aerixa-strip'
import { Lineup } from '@/components/features/ro/lineup'
import { SpecBand } from '@/components/features/ro/spec-band'
import { PlanCards } from '@/components/features/ro/plan-cards'
import { CompareTable } from '@/components/features/ro/compare-table'
import { InsidePurifier } from '@/components/features/inside/inside-purifier'
import { Section, SectionHeader } from '@/components/shared/section'
import { Reveal } from '@/components/shared/reveal'
import { CtaBand } from '@/components/shared/cta-band'
import { FaqList } from '@/components/shared/faq-list'
import { TestimonialGrid } from '@/components/shared/testimonial-grid'
import { WhereWeWork } from '@/components/features/home/where-we-work'
import { showroomRange } from '@/content/products'
import { services } from '@/content/site-content'

export const metadata: Metadata = {
  title: { absolute: 'RO purifier on rent from ₹399/month | Bharat Volt' },
  description:
    'RO water purifiers to rent from ₹399 a month or buy, with up to 9 stages including Copper, Alkaline and Zinc. Fitted and serviced at home by our technicians. Ask the price on WhatsApp.',
  alternates: { canonical: '/' },
}

/** The hero's three ways in, each to where it is explained */
const HERO_LINKS = [
  { href: '#lineup', label: 'RO purifiers', Icon: Droplets },
  { href: '#plans', label: 'Rent from ₹399', Icon: CalendarClock },
  { href: '/services', label: 'Service at home', Icon: Wrench },
]

const REASONS = [
  { title: 'Full stages, fair price', body: 'Every model runs RO with Copper, Alkaline and Zinc stages, 7 to 9 in all. You get the price on WhatsApp before you choose.' },
  { title: 'Fitted and serviced by us', body: 'Our technicians check your water TDS, fit the purifier and come back for the service visits. One shop to call.' },
  { title: 'Buy, rent or cover it', body: 'Buy outright, rent from ₹399 a month, or put any purifier on the ₹2,999 annual plan with parts.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-card">
        {/* soft light behind the purifiers, for the glass pill to blur */}
        <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-1/2 aspect-square w-[70%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--copper)_16%,transparent),transparent)] max-lg:top-auto max-lg:bottom-0 max-lg:w-[140%] max-lg:translate-y-1/4" />
        <div className="container-page relative grid items-center gap-10 pb-16 pt-12 md:pb-24 md:pt-16 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[0.95fr_1.1fr] lg:gap-12 lg:py-12">
          {/* no Reveal above the fold: hidden-until-hydrated copy holds back LCP */}
          <div className="space-y-6">
            <nav aria-label="What we do">
              <ul className="glass-pill inline-flex items-center gap-0.5 rounded-full p-1 text-[13px] sm:text-sm">
                {HERO_LINKS.map(({ href, label, Icon }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-soft-foreground transition-colors duration-150 hover:bg-foreground/[0.06] hover:text-foreground">
                      <Icon className="hidden size-4 text-copper sm:block" strokeWidth={1.5} aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <h1 className="text-[36px] leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[62px]">
              RO purifiers to buy or rent, fitted and serviced by us
            </h1>
            <p className="max-w-[34rem] text-lg text-soft-foreground">
              Up to 9 stages, including Copper, Alkaline and Zinc. Rent from ₹399 a month on a 12‑month plan, or ₹499 a month with a 3‑month minimum.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EnquireButton size="pill">Ask price on WhatsApp</EnquireButton>
              <Button asChild size="pill" variant="glass">
                <Link href="#lineup">See the range</Link>
              </Button>
            </div>
          </div>
          <HeroLineup />
        </div>
      </section>

      {/* The range */}
      <Section id="lineup" className="scroll-mt-16">
        <SectionHeader title="The range" lead="Seven models, from clear-top to faceted. Tap a colour to see it." />
        <Lineup />
      </Section>

      {/* At a glance */}
      <SpecBand />

      <InsidePurifier />

      {/* Plans */}
      <Section id="plans" className="scroll-mt-16">
        <SectionHeader
          title="Rent it, or cover it for the year"
          lead="The only prices on this site. Purifier prices come on WhatsApp, the same day."
          action={<Link href="/pricing" className="tap inline-flex items-center gap-1 text-sm text-primary hover:underline">All pricing <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" /></Link>}
        />
        <PlanCards slugs={['ro-rental', 'ro-annual']} />
      </Section>

      {/* Compare */}
      <Section className="pt-0 md:pt-0">
        <SectionHeader title="Compare the seven" />
        <CompareTable />
      </Section>

      {/* Aerixa, secondary */}
      <Section className="border-t bg-card">
        <SectionHeader
          title="Also from our showroom: Aerixa kitchen appliances"
          lead="Chimneys, hobs, induction, geysers and an air fryer, as an authorised Aerixa dealer"
          action={<Button asChild variant="ghost"><Link href="/products">All products</Link></Button>}
        />
        <AerixaStrip />
        <p className="mt-6 text-sm text-soft-foreground">
          Also at the showroom: {showroomRange.join(', ')}.{' '}
          <EnquireButton variant="link" className="tap h-auto p-0 text-sm" product="Showroom range">Ask what is in stock</EnquireButton>
        </p>
      </Section>

      {/* Why us */}
      <Section>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05} className="space-y-2 border-t pt-6">
              <h2 className="text-lg">{r.title}</h2>
              <p className="text-soft-foreground">{r.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            className="mb-0 block"
            title="Fitting and service at home"
            lead="We install what we sell, and service RO purifiers, chimneys and coolers bought elsewhere too"
            action={<div className="pt-6"><Button asChild variant="outline"><Link href="/services">All services</Link></Button></div>}
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
            {services.map(s => (
              <li key={s.title} className="space-y-1 bg-card p-5">
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-soft-foreground">{s.detail}</p>
              </li>
            ))}
            {services.length % 2 === 1 && (
              <li className="flex items-center bg-card p-5">
                <EnquireButton variant="link" className="tap h-auto p-0" product="Home service">Book a visit</EnquireButton>
              </li>
            )}
          </ul>
        </div>
      </Section>

      {/* Where we work */}
      <WhereWeWork />

      {/* Testimonials */}
      <Section className="border-t bg-card">
        <SectionHeader
          title="From our customers"
          action={<Button asChild variant="ghost"><Link href="/testimonials">More stories</Link></Button>}
        />
        <TestimonialGrid />
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader
            className="mb-0 block"
            title="Questions"
            action={<div className="pt-4"><Link href="/faq" className="tap text-sm text-primary hover:underline">All questions</Link></div>}
          />
          <FaqList />
        </div>
      </Section>

      <CtaBand title="Tell us about your water, we suggest the model" lead="Send your water source or TDS reading on WhatsApp. We reply with two or three models and today's prices, or a rental slot." />
    </>
  )
}
