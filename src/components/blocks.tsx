import { MapPin, Clock, Phone } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { Reveal } from '@/components/motion/reveal'
import { site, addressOneLine, mapsUrl, branchOneLine, branchMapsUrl } from '@/config/site'
import { faqs, testimonials } from '@/content/site-content'

export function VisitCard() {
  const tel = `tel:${site.phone.replace(/\s/g, '')}`
  return (
    <div className="grid overflow-hidden rounded-2xl border bg-card md:grid-cols-[1.1fr_1fr]">
      <div className="space-y-6 p-6 md:p-8">
        <div className="space-y-2">
          <h3 className="text-xl">{site.legalName}</h3>
          <p className="text-soft-foreground">Compare models in person before you choose</p>
        </div>
        <dl className="space-y-4 text-[15px]">
          <Row icon={MapPin} label="Jaipur store">
            <span className="block text-sm text-muted-foreground" aria-hidden="true">Jaipur store</span>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{addressOneLine}</a>
          </Row>
          <Row icon={Clock} label="Hours">
            {site.hours.map(h => <span key={h.days} className="block">{h.days}: {h.time}</span>)}
          </Row>
          <Row icon={Phone} label="Phone">
            <a href={tel} className="tap font-mono tabular hover:text-primary">{site.phone}</a>
          </Row>
          <Row icon={MapPin} label="Vasai-Virar">
            <span className="block text-sm text-muted-foreground">Also in Vasai-Virar, {site.branch.state}: sale and service</span>
            <a href={branchMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{branchOneLine}</a>
          </Row>
        </dl>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="ink"><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a></Button>
          <EnquireButton variant="outline" />
        </div>
      </div>
      <div className="relative min-h-[280px] bg-secondary">
        <iframe
          title="Bharat Volt showroom on Google Maps"
          src={`https://www.google.com/maps?q=${encodeURIComponent(addressOneLine + ", Rajasthan")}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[0.3] dark:[filter:invert(0.9)_hue-rotate(180deg)_grayscale(0.4)]"
        />
      </div>
    </div>
  )
}

function Row({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[18px_1fr] gap-3">
      <dt>
        <Icon className="mt-1 size-[18px] text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
        <span className="sr-only">{label}</span>
      </dt>
      <dd>{children}</dd>
    </div>
  )
}

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs
  return (
    <Accordion type="single" collapsible defaultValue="0" className="border-t">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={String(i)}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function TestimonialGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.05}>
          <figure className="flex h-full flex-col justify-between gap-6 rounded-xl border bg-card p-6">
            <blockquote className="text-[16px] leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="text-muted-foreground"> · {t.area} · {t.product}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

export function CtaBand({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="border-t bg-ink text-white">
      <div className="container-page flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div className="max-w-xl space-y-3">
          <h2 className="text-[28px] md:text-[34px]">{title}</h2>
          <p className="text-white/70">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <EnquireButton size="lg" />
          <Button asChild size="lg" variant="ghost" className="text-white/80 hover:bg-white/10 hover:text-white">
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone strokeWidth={1.5} /> Call the shop</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
