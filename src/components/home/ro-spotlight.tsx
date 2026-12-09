'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { productsIn } from '@/content/products'
import { ProductStage } from '@/components/three/product-stage'
import { useEnquiry } from '@/components/enquiry/enquiry'
import { cn } from '@/lib/utils'
import { RO_TAB_LABEL } from '@/lib/showcase'

const MODELS = productsIn('ro').filter(p => p.brand === 'BharatVolt')
const ease = [0.22, 1, 0.36, 1] as const

/** The Aquaneer line in 3D: pick a model, turn it, see the filter stages through the window */
export function ROSpotlight({ className }: { className?: string }) {
  const [i, setI] = useState(0)
  const p = MODELS[i]
  const reduce = useReducedMotion()
  const { open } = useEnquiry()
  const root = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.35, ease } }

  return (
    <div ref={root} className={cn('relative overflow-hidden rounded-2xl border bg-[radial-gradient(110%_80%_at_50%_10%,var(--secondary),var(--background))]', className)}>
      <ProductStage visual={p.visual} label={`3D model of ${p.name}`} scroll={scrollYProgress} className="aspect-[2/3] w-full -translate-y-8 sm:aspect-square sm:-translate-y-10" />

      <div role="tablist" aria-label="Aquaneer models" className="glass absolute left-3 top-3 flex gap-1 rounded-xl p-1">
        {MODELS.map((x, k) => (
          <button
            key={x.slug}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={cn(
              'h-10 rounded-lg px-3 sm:h-8 text-sm transition-colors duration-150',
              k === i ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground',
            )}
          >
            {x.visual.kind === 'ro' ? RO_TAB_LABEL(x.visual.model) : x.name}
          </button>
        ))}
      </div>

      <div className="glass absolute inset-x-3 bottom-3 rounded-xl p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.slug} {...fade} className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-0.5">
              <Link href={`/products/${p.slug}`} className="font-medium hover:text-primary">{p.name}</Link>
              <p className="text-sm text-soft-foreground">{p.tagline}</p>
              <p className="font-mono text-xs text-muted-foreground">{p.specs[0].value} · {p.specs[1].value}</p>
            </div>
            <button
              type="button"
              onClick={() => open(p.name)}
              className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              Ask price
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
