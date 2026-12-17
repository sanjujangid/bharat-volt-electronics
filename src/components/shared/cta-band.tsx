import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { site } from '@/config/site'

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
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone strokeWidth={1.5} aria-hidden="true" /> Call the shop</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
