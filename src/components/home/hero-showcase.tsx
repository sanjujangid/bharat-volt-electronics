'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { getProduct } from '@/content/products'
import { ProductStage } from '@/components/three/product-stage'
import { useEnquiry } from '@/components/enquiry/enquiry'
import { buildWhatsAppMessage } from '@/lib/enquiry/enquiry'
import { cn } from '@/lib/utils'
import { HERO_SLUGS } from '@/lib/showcase'

const PICKS = ['RO', 'Chimney', 'Hob'].map((tab, i) => ({ tab, p: getProduct(HERO_SLUGS[i])! }))
const ease = [0.22, 1, 0.36, 1] as const

/** Hero moment: the product in 3D, turning as the page scrolls, plus the WhatsApp message it would start */
export function HeroShowcase() {
  const [i, setI] = useState(0)
  const { p } = PICKS[i]
  const reduce = useReducedMotion()
  const { open } = useEnquiry()
  const root = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.3, ease } }

  return (
    <div ref={root} className="relative">
      <div className="relative overflow-hidden rounded-2xl border bg-[radial-gradient(110%_80%_at_50%_15%,var(--secondary),var(--background))]">
        <ProductStage visual={p.visual} image={p.image} label={`3D model of ${p.name}`} scroll={scrollYProgress} className="aspect-[4/5] w-full sm:aspect-[5/4]" />

        <div role="tablist" aria-label="Example products" className="glass absolute left-3 top-3 flex gap-1 rounded-xl p-1">
          {PICKS.map((x, k) => (
            <button
              key={x.p.slug}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={cn(
                'h-10 rounded-lg px-3 sm:h-8 text-sm transition-colors duration-150',
                k === i ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground',
              )}
            >
              {x.tab}
            </button>
          ))}
        </div>
        <p className="pointer-events-none absolute right-4 top-5 hidden font-mono text-xs text-muted-foreground sm:block">Drag to turn</p>

        <div className="glass absolute inset-x-3 bottom-3 rounded-xl px-4 py-3 sm:right-auto sm:max-w-[52%]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.slug} {...fade}>
              <Link href={`/products/${p.slug}`} className="text-sm font-medium hover:text-primary">{p.name}</Link>
              <p className="text-sm text-soft-foreground">{p.tagline}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* The message this product would start */}
      <button
        type="button"
        onClick={() => open(p.name)}
        className="glass group absolute -bottom-12 right-4 hidden w-[290px] rounded-xl p-3 text-left transition-colors duration-150 sm:block lg:right-[-28px]"
      >
        <span className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>WhatsApp to Bharat Volt</span>
          <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">Send</span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={p.slug} {...fade} className="block rounded-lg rounded-tr-sm bg-secondary/80 px-3 py-2 text-sm leading-relaxed">
            {buildWhatsAppMessage({ name: 'Priya', phone: '', product: p.name, area: 'Jhotwara' })}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  )
}
