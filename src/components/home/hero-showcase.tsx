'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getProduct } from '@/content/products'
import { ProductVisual } from '@/components/product/product-visual'
import { inr } from '@/lib/format'
import { useEnquiry } from '@/components/enquiry/enquiry'
import { buildWhatsAppMessage } from '@/lib/enquiry/enquiry'
import { cn } from '@/lib/utils'

const PICKS = ['aerixa-vento-bldc', 'aerixa-ather-90', 'aerixa-glasstop-quad']
  .map(s => getProduct(s)!)
const ease = [0.22, 1, 0.36, 1] as const

/** Hero moment: the product drawing plus the WhatsApp message it would start. */
export function HeroShowcase() {
  const [i, setI] = useState(0)
  const p = PICKS[i]
  const reduce = useReducedMotion()
  const { open } = useEnquiry()
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.3, ease } }

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border bg-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.slug} {...fade}>
            <ProductVisual visual={p.visual} label={`Drawing of ${p.name}`} className="aspect-[5/4]" />
          </motion.div>
        </AnimatePresence>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
          <div role="tablist" aria-label="Example products" className="flex gap-1 rounded-lg bg-secondary p-1">
            {PICKS.map((x, k) => (
              <button
                key={x.slug}
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className={cn(
                  'h-8 rounded-md px-3 text-sm transition-colors duration-150',
                  k === i ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground',
                )}
              >
                {x.visual.kind === 'chimney' ? `${x.visual.width} cm` : `${x.visual.burners} burner`}
              </button>
            ))}
          </div>
          <Link href={`/products/${p.slug}`} className="text-sm text-soft-foreground hover:text-primary">
            {p.name} · <span className="font-mono tabular text-foreground">{inr(p.price)}</span>
          </Link>
        </div>
      </div>

      {/* The message this product would start */}
      <button
        type="button"
        onClick={() => open(p.name)}
        className="group absolute -bottom-10 left-4 right-4 rounded-xl border bg-card p-3 text-left shadow-float transition-colors duration-150 hover:border-input sm:left-auto sm:right-[-24px] sm:w-[300px]"
      >
        <span className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>WhatsApp to Bharat Volt</span>
          <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">Send</span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={p.slug} {...fade} className="block rounded-lg rounded-tr-sm bg-secondary px-3 py-2 text-sm leading-relaxed">
            {buildWhatsAppMessage({ name: 'Priya', phone: '', product: p.name, area: 'Jhotwara' })}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  )
}
