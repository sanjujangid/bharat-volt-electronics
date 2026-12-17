'use client'

import { useState, type ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import type { Colour, Product } from '@/content/products'
import { ColourPhoto } from '@/components/features/ro/colour-photo'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { Button } from '@/components/ui/button'
import { defaultColourIndex, enquiryLabel, knowMoreMessage, stockNotice, switchableColours } from '@/domain/ro'
import { whatsappUrl } from '@/lib/whatsapp'
import { site } from '@/config/site'

/**
 * Product page top: photo with colour swatches beside the details column.
 * Owns the chosen colour so both WhatsApp buttons name it, and shows the
 * stock label beside the swatches (never on the photo).
 */
export function ProductViewer({ p, info, note }: { p: Product; info: ReactNode; note: ReactNode }) {
  const [colour, setColour] = useState<Colour | undefined>(() => switchableColours(p)[defaultColourIndex(p)])
  const notice = stockNotice(p, colour)
  const bg = p.brand === 'Aerixa' ? 'bg-white' : 'bg-[radial-gradient(120%_90%_at_50%_0%,var(--secondary),var(--background))]'
  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div className={`rounded-2xl border p-4 ${bg}`}>
        <ColourPhoto p={p} sizes="(min-width: 1024px) 55vw, 100vw" priority className="aspect-[4/3]" imageClassName="p-4" onChange={setColour} showName />
        <div role="status" aria-live="polite">
          {notice && <p className="mt-3 rounded-xl border border-destructive/40 bg-card px-4 py-3 text-lg font-medium text-destructive">{notice.label}</p>}
        </div>
      </div>
      <div className="space-y-6">
        {info}
        <div className="flex flex-col gap-2 sm:flex-row">
          {notice ? (
            <Button asChild size="lg" className="sm:flex-1">
              <a href={whatsappUrl(site.whatsapp, notice.message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle strokeWidth={1.5} aria-hidden="true" /> {notice.button}
              </a>
            </Button>
          ) : (
            <EnquireButton size="lg" product={enquiryLabel(p, colour)} className="sm:flex-1">Ask price on WhatsApp</EnquireButton>
          )}
          <Button asChild size="lg" variant="outline" className="sm:flex-1">
            <a href={whatsappUrl(site.whatsapp, knowMoreMessage(p, colour))} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.5} aria-hidden="true" /> Know more on WhatsApp
            </a>
          </Button>
        </div>
        {note}
      </div>
    </div>
  )
}
