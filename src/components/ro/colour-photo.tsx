'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Colour, Product } from '@/content/products'
import { otherColours, switchableColours } from '@/lib/ro'
import { cn } from '@/lib/utils'

/**
 * A model's cut-out photo with colour swatches. Only photographed colours get
 * a swatch; the rest are listed as "Also in …" so no swatch leads to a blank.
 */
export function ColourPhoto({
  p,
  sizes,
  priority,
  className,
  imageClassName,
  onChange,
}: {
  p: Product
  sizes: string
  priority?: boolean
  className?: string
  imageClassName?: string
  onChange?: (c: Colour) => void
}) {
  const colours = switchableColours(p)
  const others = otherColours(p)
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  const current = colours[i]
  const src = current?.image ?? p.image

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image src={src} alt={`${p.name}${current && colours.length > 1 ? `, ${current.label}` : ''}`} fill sizes={sizes} priority={priority} className={cn('object-contain', imageClassName)} />
          </motion.div>
        </AnimatePresence>
      </div>
      {(colours.length > 1 || others.length > 0) && (
        <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1">
          {colours.length > 1 && (
            <div role="radiogroup" aria-label={`${p.name} colour`} className="flex">
              {colours.map((c, k) => (
                <button
                  key={c.label}
                  type="button"
                  role="radio"
                  aria-checked={k === i}
                  aria-label={c.label}
                  title={c.label}
                  onClick={e => { e.preventDefault(); setI(k); onChange?.(c) }}
                  className="grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <span
                    className={cn('size-5 rounded-full border border-foreground/20 transition-shadow duration-150', k === i && 'ring-2 ring-copper ring-offset-2 ring-offset-background')}
                    style={{ background: c.swatch }}
                  />
                </button>
              ))}
            </div>
          )}
          {others.length > 0 && <p className="text-xs text-muted-foreground">Also in {others.join(', ')}</p>}
        </div>
      )}
    </div>
  )
}
