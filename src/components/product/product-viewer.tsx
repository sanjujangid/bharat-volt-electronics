'use client'

import { useState, type ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import type { Colour, Product } from '@/content/products'
import { ColourPhoto } from '@/components/ro/colour-photo'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { Button } from '@/components/ui/button'
import { enquiryLabel, knowMoreMessage } from '@/lib/ro'
import { whatsappUrl } from '@/lib/enquiry/enquiry'
import { site } from '@/config/site'

/**
 * Product page top: photo with colour swatches beside the details column.
 * Owns the chosen colour so both WhatsApp buttons name it.
 */
export function ProductViewer({ p, info, note }: { p: Product; info: ReactNode; note: ReactNode }) {
  const [colour, setColour] = useState<Colour | undefined>(p.colours?.[0])
  const bg = p.brand === 'Aerixa' ? 'bg-white' : 'bg-[radial-gradient(120%_90%_at_50%_0%,var(--secondary),var(--background))]'
  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div className={`rounded-2xl border p-4 ${bg}`}>
        <ColourPhoto p={p} sizes="(min-width: 1024px) 55vw, 100vw" priority className="aspect-[4/3]" imageClassName="p-4" onChange={setColour} />
      </div>
      <div className="space-y-6">
        {info}
        <div className="flex flex-col gap-2 sm:flex-row">
          <EnquireButton size="lg" product={enquiryLabel(p, colour)} className="sm:flex-1">Ask price on WhatsApp</EnquireButton>
          <Button asChild size="lg" variant="outline" className="sm:flex-1">
            <a href={whatsappUrl(site.whatsapp, knowMoreMessage(p, colour))} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.5} /> Know more on WhatsApp
            </a>
          </Button>
        </div>
        {note}
      </div>
    </div>
  )
}
