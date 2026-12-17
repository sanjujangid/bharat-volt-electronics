import { MapPin, Clock, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { site, addressOneLine, mapsUrl, branchOneLine, branchMapsUrl } from '@/config/site'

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
