import type { Metadata } from 'next'
import { Section, SectionHeader } from '@/components/section'
import { Reveal } from '@/components/motion/reveal'
import { CtaBand } from '@/components/blocks'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { ProductCard } from '@/components/product/product-card'
import Image from 'next/image'
import { productsIn } from '@/content/products'
import { roServices } from '@/content/site-content'
import { InsidePurifier } from '@/components/inside/inside-purifier'

export const metadata: Metadata = {
  title: 'RO water purifiers and RO service',
  description: 'Seven RO purifiers to buy or rent, and RO installation, filter change, repair and yearly maintenance for every brand in Jaipur.',
}

const STEPS = [
  { n: '01', title: 'Tell us the purifier and the problem', body: 'Send the brand, model and what is wrong on WhatsApp, or ask for a water test if you are buying.' },
  { n: '02', title: 'A technician visits', body: 'We check TDS, flow and filters at home and tell you what needs changing before we touch anything.' },
  { n: '03', title: 'Fixed, tested, shown', body: 'We fit the parts, test the output TDS in front of you and hand back the old filters.' },
]

export default function ROPage() {
  return (
    <>
      <section className="border-b bg-card">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal className="space-y-6">
            <p className="font-mono text-sm text-muted-foreground">RO sale and service</p>
            <h1 className="text-[40px] leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
              Clean water at home, and someone to call when it changes
            </h1>
            <p className="max-w-[34rem] text-lg text-soft-foreground">
              We sell and rent seven RO purifiers, and service every RO brand in Jaipur: installation, filter and membrane change, repair and yearly maintenance.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EnquireButton size="lg" product="RO service">Book an RO service</EnquireButton>
              <EnquireButton size="lg" variant="outline" product="RO purifier">Ask purifier prices</EnquireButton>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative aspect-square w-full">
              <Image src="/products/ro/aqua-grand-plus-black.webp" alt="Aqua Grand+ RO purifier" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHeader title="Purifiers we sell" lead="Seven models, fitted and serviced by the shop that sold them" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productsIn('ro').map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
      </Section>

      <InsidePurifier />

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
            <Reveal key={s.n} delay={i * 0.05} className="space-y-2 border-t pt-6">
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
