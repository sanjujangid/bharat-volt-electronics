'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { heroModels, rotateHero } from '@/domain/ro'
import { cn } from '@/lib/utils'

const MODELS = heroModels()
type Slug = string

/** Slot boxes in the 5:4 stage, in order [left, right, front] */
const SLOTS = [
  'bottom-[3%] left-0 h-[74%] w-[40%] brightness-[0.72] hover:brightness-[0.85]',
  'bottom-[3%] left-[62%] h-[74%] w-[38%] brightness-[0.72] hover:brightness-[0.85]',
  'z-10 bottom-[2%] left-[23%] h-[94%] w-[54%]',
]

/**
 * Hero visual: three cut-outs on a soft contact shadow. Tap a back purifier,
 * or swipe on a touch screen, to bring it to the front; the three slide into place.
 * Plain images, no WebGL, so the hero paints fast.
 */
export function HeroLineup() {
  const reduce = useReducedMotion()
  const [order, setOrder] = useState<Slug[]>(() => MODELS.map(m => m.slug))
  const bring = (slug: Slug) => setOrder(o => rotateHero(o, slug))

  // the pressed button leaves with its model; focus follows to the old front, now in that slot
  const buttons = useRef<Record<Slug, HTMLButtonElement | null>>({})
  const focusNext = useRef<Slug | null>(null)
  useEffect(() => {
    if (focusNext.current) buttons.current[focusNext.current]?.focus()
    focusNext.current = null
  }, [order])

  // touch and pen only; touch-action: pan-y keeps vertical scrolling native
  const from = useRef<number | null>(null)
  const swipe = {
    onPointerDown: (e: React.PointerEvent) => { if (e.pointerType !== 'mouse') from.current = e.clientX },
    onPointerUp: (e: React.PointerEvent) => {
      const x0 = from.current
      from.current = null
      if (x0 === null || Math.abs(e.clientX - x0) < 48) return
      bring(order[e.clientX < x0 ? 1 : 0])
    },
    onPointerCancel: () => { from.current = null },
  }

  return (
    <div className="relative aspect-[5/4] w-full touch-pan-y select-none" {...swipe}>
      <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[1%] h-[6%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.45),transparent)]" />
      {MODELS.map(m => {
        const slot = order.indexOf(m.slug)
        const front = slot === 2
        return (
          <motion.div
            key={m.slug}
            layout={!reduce}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn('absolute transition-[filter] duration-300 ease-brand', SLOTS[slot])}
          >
            <Image
              src={m.image}
              alt={m.name}
              fill
              priority={m.slug === MODELS[2].slug}
              draggable={false}
              // one size for every slot, so a model coming forward keeps its loaded photo
              sizes="(min-width: 1024px) 30vw, 54vw"
              className={cn('object-contain object-bottom', front && 'drop-shadow-[0_24px_40px_rgb(0_0_0/0.45)]')}
            />
            {!front && (
              <button
                type="button"
                aria-label={`Bring ${m.name} to the front`}
                ref={el => { buttons.current[m.slug] = el }}
                onClick={() => { focusNext.current = order[2]; bring(m.slug) }}
                className="absolute inset-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
