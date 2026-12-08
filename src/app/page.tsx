import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { HeroShowcase } from '@/components/home/hero-showcase'
import { ProductCard } from '@/components/product/product-card'
import { Section, SectionHeader } from '@/components/section'
import { Reveal } from '@/components/motion/reveal'
import { CtaBand, FaqList, TestimonialGrid, VisitCard } from '@/components/blocks'
import { categories, getProduct, products, productsIn, showroomRange } from '@/content/products'
import { services } from '@/content/site-content'
import { inr } from '@/lib/format'

const FEATURED = {
  chimneys: ['aerixa-ather-60', 'aerixa-oya-bldc', 'aerixa-vento-bldc'],
  'gas-stoves': ['aerixa-magmus-trio', 'aerixa-glasstop-quad', 'aerixa-ss-trio'],
} as const

const REASONS = [
  { title: 'See it before you buy', body: 'Come to the showroom in Jhotwara to compare sizes and finishes in person, with someone who can explain the difference.' },
  { title: 'Fitted by our own team', body: 'Our technicians mount the chimney and route the duct to the outside wall. Fitting is free inside Jaipur.' },
  { title: 'Warranty handled for you', body: 'If something fails within warranty, call us and we register the claim with the brand for you.' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b bg-card">
        <div className="container-page grid items-center gap-16 pb-24 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <Reveal className="space-y-6">
            <p className="font-mono text-sm text-muted-foreground">Jhotwara, Jaipur</p>
            <h1 className="text-[40px] leading-[1.06] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]">
              Kitchen chimneys and gas stoves, fitted in your home
            </h1>
            <p className="max-w-[34rem] text-lg text-soft-foreground">
              Aerixa hoods from 60 to 90 cm and stoves from 2 to 4 burners. Check prices and specs here, then message us on WhatsApp for stock and a fitting date.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <EnquireButton size="lg" />
              <Button asChild size="lg" variant="outline">
                <Link href="/products">See all products</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <HeroShowcase />
          </Reveal>
        </div>
      </section>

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
        <SectionHeader title="What we sell" lead="Two ranges listed here with prices, and more in the showroom" />
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((c, i) => {
            const list = productsIn(c.slug)
            const min = Math.min(...list.map(p => p.price))
            const max = Math.max(...list.map(p => p.price))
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
                      {list.length} models · {inr(min)} to {inr(max)}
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
          <EnquireButton variant="link" className="h-auto p-0 text-sm" product="Showroom range">Ask what is in stock</EnquireButton>
        </p>
      </Section>

      {/* Featured */}
      <Section className="border-y bg-card">
        <Tabs defaultValue="chimneys">
          <SectionHeader
            title="Popular models"
            lead="Prices include GST. We confirm today's price on WhatsApp"
            action={
              <TabsList>
                <TabsTrigger value="chimneys">Chimneys</TabsTrigger>
                <TabsTrigger value="gas-stoves">Gas stoves</TabsTrigger>
              </TabsList>
            }
          />
          {(Object.keys(FEATURED) as (keyof typeof FEATURED)[]).map(k => (
            <TabsContent key={k} value={k} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED[k].map(s => <ProductCard key={s} p={getProduct(s)!} />)}
            </TabsContent>
          ))}
        </Tabs>
        <div className="mt-8">
          <Button asChild variant="outline"><Link href="/products">See all {products.length} models <ArrowRight strokeWidth={1.5} /></Link></Button>
        </div>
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
                <EnquireButton variant="link" className="h-auto p-0" product="Home service">Book a visit</EnquireButton>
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
            action={<div className="pt-4"><Link href="/faq" className="text-sm text-primary hover:underline">All questions</Link></div>}
          />
          <FaqList />
        </div>
      </Section>

      <CtaBand title="Tell us your kitchen, we suggest the model" lead="Send the stove size and wall width on WhatsApp. We reply with two or three options and today's prices." />
    </>
  )
}
