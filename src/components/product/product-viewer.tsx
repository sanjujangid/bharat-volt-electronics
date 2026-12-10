'use client'

import { useState } from 'react'
import type { Colour, Product } from '@/content/products'
import { ColourPhoto } from '@/components/ro/colour-photo'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { enquiryLabel, switchableColours } from '@/lib/ro'

/** Product page photo; RO models with more than one photographed colour get swatches and a colour-aware ask button */
export function ProductViewer({ p }: { p: Product }) {
  const [colour, setColour] = useState<Colour | undefined>(p.colours?.[0])
  const bg = p.brand === 'Aerixa' ? 'bg-white' : 'bg-[radial-gradient(120%_90%_at_50%_0%,var(--secondary),var(--background))]'
  return (
    <div className={`rounded-2xl border p-4 ${bg}`}>
      <ColourPhoto p={p} sizes="(min-width: 1024px) 55vw, 100vw" priority className="aspect-[4/3]" imageClassName="p-4" onChange={setColour} />
      {switchableColours(p).length > 1 && (
        <EnquireButton product={enquiryLabel(p, colour)} variant="outline" className="mt-2 w-full sm:w-auto">Ask price for {colour?.label}</EnquireButton>
      )}
    </div>
  )
}
