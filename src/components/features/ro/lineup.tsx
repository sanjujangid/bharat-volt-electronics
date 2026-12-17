'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { productsIn, type Colour, type Product } from '@/content/products'
import { ColourPhoto } from '@/components/features/ro/colour-photo'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { defaultColourIndex, enquiryLabel, switchableColours } from '@/domain/ro'

const MODELS = productsIn('ro')

/** All seven models: a swipe row on phones, a grid on desktop */
export function Lineup() {
  return (
    <ul
      aria-label="RO models"
      className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
    >
      {MODELS.map(p => <Tile key={p.slug} p={p} />)}
    </ul>
  )
}

function Tile({ p }: { p: Product }) {
  const [colour, setColour] = useState<Colour | undefined>(() => switchableColours(p)[defaultColourIndex(p)])
  return (
    <li className="group flex w-[78%] shrink-0 snap-start flex-col rounded-2xl border bg-card p-4 transition-colors duration-150 hover:border-input sm:w-[46%] lg:w-auto">
      <ColourPhoto
        p={p}
        sizes="(min-width: 1024px) 22vw, 78vw"
        className="aspect-[4/5]"
        imageClassName="p-3 transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
        onChange={setColour}
        href={`/products/${p.slug}`}
      />
      <div className="mt-3 flex flex-1 flex-col gap-3">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{p.series}</p>
          <Link href={`/products/${p.slug}`} className="tap inline-flex items-center gap-1 text-lg font-medium hover:text-primary">
            {p.name}
            <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <p className="text-sm text-soft-foreground">{p.tagline}</p>
        </div>
        <EnquireButton product={enquiryLabel(p, colour)} variant="outline" className="mt-auto w-full">Ask price</EnquireButton>
      </div>
    </li>
  )
}
