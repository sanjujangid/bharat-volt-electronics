'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Colour, Product } from '@/content/products'
import { defaultColourIndex, otherColours, switchableColours } from '@/domain/ro'
import { radioKeyIndex } from '@/lib/radio'
import { cn } from '@/lib/utils'

/**
 * A model's cut-out photo with colour swatches. Only photographed colours get
 * a swatch; the rest are listed as "Also in …" so no swatch leads to a blank.
 * With href, the photo links there (the swatches stay outside the link).
 * With showName, the chosen colour's name follows the swatches.
 */
export function ColourPhoto({
  p,
  sizes,
  priority,
  className,
  imageClassName,
  onChange,
  href,
  showName,
}: {
  p: Product
  sizes: string
  priority?: boolean
  className?: string
  imageClassName?: string
  onChange?: (c: Colour) => void
  href?: string
  showName?: boolean
}) {
  const colours = switchableColours(p)
  const others = otherColours(p)
  const [i, setI] = useState(() => defaultColourIndex(p))
  const reduce = useReducedMotion()
  const current = colours[i]
  const src = current?.image ?? p.image
  const swatches = useRef<(HTMLButtonElement | null)[]>([])
  const pick = (k: number) => { setI(k); onChange?.(colours[k]) }
  // one tab stop for the group; arrows, Home and End move the choice (WAI-ARIA radio pattern)
  const onKey = (e: React.KeyboardEvent) => {
    const k = radioKeyIndex(e.key, i, colours.length)
    if (k === null) return
    e.preventDefault()
    pick(k)
    swatches.current[k]?.focus()
  }
  const photo = (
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
  )

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {href ? (
        // the model name is the accessible link; this copy is for pointer and touch only
        <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block min-h-0 flex-1">{photo}</Link>
      ) : (
        <div className="relative min-h-0 flex-1">{photo}</div>
      )}
      {colours.length + others.length > 1 && (
        <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1">
          {colours.length > 0 && (
            <div role="radiogroup" aria-label={`${p.name} colour`} className="flex" onKeyDown={onKey}>
              {colours.map((c, k) => (
                <button
                  key={c.label}
                  ref={el => { swatches.current[k] = el }}
                  type="button"
                  tabIndex={k === i ? 0 : -1}
                  role="radio"
                  aria-checked={k === i}
                  aria-label={c.label}
                  title={c.label}
                  onClick={e => { e.preventDefault(); pick(k) }}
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
          {showName && current && <span className="text-sm font-medium">{current.label}</span>}
          {others.length > 0 && <p className="text-xs text-muted-foreground">Also in {others.join(', ')}</p>}
        </div>
      )}
    </div>
  )
}
