'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Product } from '@/content/products'
import { cn } from '@/lib/utils'

/** Product page photo; RO models with more than one photographed colour get colour tabs */
export function ProductViewer({ p }: { p: Product }) {
  const colours = p.colours?.filter(c => c.image) ?? []
  const [i, setI] = useState(0)
  const src = colours[i]?.image ?? p.image

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-[radial-gradient(120%_90%_at_50%_0%,var(--secondary),var(--background))]">
      <div className="relative aspect-[4/3] w-full">
        <Image key={src} src={src} alt={p.name} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain p-8" priority />
      </div>
      {colours.length > 1 && (
        <div role="tablist" aria-label="Colour" className="glass absolute bottom-3 left-3 flex gap-1 rounded-xl p-1">
          {colours.map((c, k) => (
            <button
              key={c.label}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={cn('h-10 rounded-lg px-3 text-sm transition-colors duration-150 sm:h-8', k === i ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground')}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
