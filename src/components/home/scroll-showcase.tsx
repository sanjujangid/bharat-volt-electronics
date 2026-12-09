'use client'

import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { getProduct, type Product } from '@/content/products'
import { ProductStage } from '@/components/three/product-stage'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { hold, panelOnRight, side, SHOWCASE_SLUGS } from '@/lib/showcase'

const ITEMS = SHOWCASE_SLUGS.map(s => getProduct(s)!)
const N = ITEMS.length

const mq = '(min-width: 1024px)'
const subscribe = (cb: () => void) => {
  const m = matchMedia(mq)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

/**
 * The range, one product per screen: the model sweeps left and right as the
 * page scrolls, its description takes the other side on a frosted panel, and
 * scrolling back plays it in reverse.
 */
export function ScrollShowcase() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const wide = useSyncExternalStore(subscribe, () => matchMedia(mq).matches, () => true)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const v = useTransform(scrollYProgress, p => Math.min(Math.max(p, 0), 1) * (N - 1))
  const [idx, setIdx] = useState(0)
  useMotionValueEvent(v, 'change', x => setIdx(Math.min(N - 1, Math.round(x))))

  const move = wide && !reduce
  // stage is 58% wide; on the right it sits at 42% of the row = 72.4% of its own width
  const stageX = useTransform(v, x => (move ? `${side(x) * 72.4}%` : '0%'))
  const turn = useMemo(() => ({ get: () => v.get() - idx + 0.5 }), [v, idx])
  const p = ITEMS[idx]

  return (
    <section ref={root} aria-labelledby="range-title" className="relative border-y bg-card" style={{ height: `${N * 100}svh` }}>
      <div className="sticky top-16 h-[calc(100svh-64px)] overflow-hidden bg-[radial-gradient(90%_70%_at_50%_45%,var(--secondary),var(--card))]">
        <div className="container-page relative h-full">
          <div className="absolute left-5 right-5 top-6 flex items-baseline justify-between md:left-8 md:right-8">
            <h2 id="range-title" className="text-lg">The Aerixa range, up close</h2>
            <p className="font-mono text-sm text-muted-foreground tabular">
              {String(idx + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
            </p>
          </div>

          <motion.div style={{ x: stageX }} className="absolute inset-x-0 top-16 h-[52%] lg:inset-y-16 lg:h-auto lg:w-[58%]">
            <ProductStage visual={p.visual} image={p.image} label={`3D model of ${p.name}`} scroll={turn} className="size-full" />
          </motion.div>

          {ITEMS.map((item, i) => (
            <Panel key={item.slug} p={item} i={i} v={v} move={move} reduce={!!reduce} active={i === idx} />
          ))}

          <div aria-hidden="true" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5">
            {ITEMS.map((x, i) => (
              <span key={x.slug} className={`h-1 rounded-full transition-[width,background-color] duration-300 ${i === idx ? 'w-6 bg-primary' : 'w-1.5 bg-foreground/20'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Panel({ p, i, v, move, reduce, active }: { p: Product; i: number; v: MotionValue<number>; move: boolean; reduce: boolean; active: boolean }) {
  const opacity = useTransform(v, x => 1 - Math.min(Math.abs(hold(x) - i) * 1.8, 1))
  const y = useTransform(v, x => (reduce ? 0 : (hold(x) - i) * -40))
  const right = panelOnRight(i, move)
  return (
    <motion.article
      style={{ opacity, y }}
      aria-hidden={!active}
      inert={!active}
      className={`glass absolute bottom-14 left-5 right-5 rounded-2xl p-5 md:left-8 md:right-8 md:p-6 lg:bottom-auto lg:top-1/2 lg:w-[38%] lg:-translate-y-1/2 lg:p-8 ${
        right ? 'lg:left-auto lg:right-8' : 'lg:left-8 lg:right-auto'
      }`}
    >
      <p className="font-mono text-xs text-muted-foreground">Aerixa · {p.sizes ?? p.specs[0].value}</p>
      <h3 className="mt-2 text-2xl tracking-[-0.01em] lg:text-[32px]">{p.name}</h3>
      <p className="mt-1 text-soft-foreground">{p.tagline}</p>
      <p className="mt-4 hidden text-[15px] leading-relaxed text-soft-foreground lg:block">{p.description}</p>
      <dl className="mt-4 hidden font-mono text-xs sm:block">
        {p.specs.slice(1, 4).map(s => (
          <div key={s.label} className="flex justify-between gap-4 border-t py-1.5">
            <dt className="text-muted-foreground">{s.label}</dt>
            <dd className="text-right">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <EnquireButton product={p.name}>Ask price on WhatsApp</EnquireButton>
        <Link href={`/products/${p.slug}`} className="tap text-sm text-soft-foreground hover:text-primary">Details and specs</Link>
      </div>
    </motion.article>
  )
}
