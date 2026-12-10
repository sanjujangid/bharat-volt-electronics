import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/enquiry/enquiry'
import Image from 'next/image'
import { Section, SectionHeader } from '@/components/section'
import { Reveal } from '@/components/motion/reveal'
import { CtaBand, FaqList, TestimonialGrid, VisitCard } from '@/components/blocks'
import { categories, productsIn, showroomRange } from '@/content/products'
import { roServices, services } from '@/content/site-content'

const REASONS = [
  { title: 'See it before you buy', body: 'Come to the showroom in Jhotwara to compare sizes and finishes in person, with someone who can explain the difference.' },
  { title: 'Fitted by our own team', body: 'Our technicians mount the chimney, fit the purifier and route the duct to the outside wall. Chimney fitting is free inside Jaipur.' },
  { title: 'Warranty handled for you', body: 'If something fails within warranty, call us and we register the claim with the brand for you.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b bg-card">
        <div className="container-page grid items-center gap-16 pb-24 pt-14 md:pb-28 md:pt-20 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[0.95fr_1.1fr] lg:gap-12 lg:py-16">
          <Reveal className="space-y-6">
            <p className="font-mono text-sm text-muted-foreground">Jhotwara, Jaipur · Authorised Aerixa dealer</p>
            <h1 className="text-[34px] leading-[1.08] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]">
              RO purifiers and kitchen appliances, fitted and serviced at home
            </h1>
            <p className="max-w-[34rem] text-lg text-soft-foreground">
              Seven RO purifiers to buy or rent, and RO service for every brand, plus Aerixa chimneys, hobs and geysers. Ask the price on WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EnquireButton size="lg">Ask price on WhatsApp</EnquireButton>
              <Button asChild size="lg" variant="outline">
                <Link href="/ro">RO sale and service</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative aspect-[4/5] w-full sm:aspect-[5/4]">
              <Image src="/products/ro/brio-black.webp" alt="Brio RO purifier" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* RO sale and service */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-square w-full">
              <Image src="/products/ro/aquatica-black.webp" alt="Aquatica RO purifier" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
            </div>
          </Reveal>
          <div className="order-1 space-y-8 lg:order-2">
            <SectionHeader
              className="mb-0 block"
              title="RO sale and service, our main work"
              lead="Seven purifiers to buy or rent, and service for whichever RO you already have"
            />
            <ul className="divide-y border-y">
              {roServices.map(s => (
                <li key={s.title} className="grid gap-1 py-3 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <p className="font-medium">{s.title}</p>
                  <p className="text-sm text-soft-foreground">{s.detail}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <EnquireButton product="RO service">Book an RO service</EnquireButton>
              <Button asChild variant="outline"><Link href="/ro">All seven models <ArrowRight strokeWidth={1.5} /></Link></Button>
            </div>
          </div>
        </div>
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

      {/* Categories */}
      <Section className="pt-0 md:pt-0">
        <SectionHeader title="What we sell" lead="Our RO line and the full Aerixa range, with more in the showroom" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const count = productsIn(c.slug).length
            return (
              <Reveal key={c.slug} delay={i * 0.05}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 rounded-xl border bg-card p-6 transition-colors duration-150 hover:border-input md:p-8"
                >
                  <div className="space-y-2">
                    <h3 className="text-2xl">{c.name}</h3>
                    <p className="text-soft-foreground">{c.summary}</p>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <p className="font-mono text-sm text-muted-foreground tabular">
                      {count} {count === 1 ? 'model' : 'models'} · price on enquiry
                    </p>
                    <ArrowRight className="size-5 text-muted-foreground transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-primary" strokeWidth={1.5} />
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-soft-foreground">
          Also at the showroom: {showroomRange.join(', ')}.{' '}
          <EnquireButton variant="link" className="tap h-auto p-0 text-sm" product="Showroom range">Ask what is in stock</EnquireButton>
        </p>
      </Section>

      {/* Services */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            className="mb-0 block"
            title="Fitting and service at home"
            lead="We install what we sell, and service chimneys, RO purifiers and coolers bought elsewhere too"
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

      {/* Visit */}
      <Section className="pt-0 md:pt-0">
        <SectionHeader title="Visit the showroom" lead="Near Nangal Puliya, opposite Vardhman Horizon" />
        <Reveal><VisitCard /></Reveal>
      </Section>

      {/* Testimonials */}
      <Section className="border-t bg-card">
        <SectionHeader
          title="From customers in Jaipur"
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

      <CtaBand title="Tell us your kitchen or your water, we suggest the model" lead="Send the stove size, wall width or your RO brand on WhatsApp. We reply with two or three options and today's prices." />
    </>
  )
}
