'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { STAGE_GROUPS } from '@/lib/stages'

/**
 * "Inside the purifier": the nine stages as the three jobs a buyer asks about.
 * Normal scroll, no pinning. Card text is plain markup; only the water line
 * (drawn per card) and the stage chips animate, once, when a card comes into view.
 * Server HTML and no-JS show everything complete. After hydration, only cards still
 * off-screen are hidden (instantly) so they can play in; cards already on screen,
 * and everything under reduced motion, stay as they are.
 */
const line: Variants = {
  hidden: { pathLength: 0, transition: { duration: 0 } },
  shown: { pathLength: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}
const chip: Variants = {
  hidden: { opacity: 0.0001, y: 6, transition: { duration: 0 } },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.5 + i * 0.08, duration: 0.3 } }),
}

export function InsidePurifier() {

  return (
    <section id="inside" aria-labelledby="inside-title" className="border-y bg-card py-20 md:py-24">
      <div className="container-page">
        <div className="mb-10 max-w-xl space-y-3">
          <h2 id="inside-title" className="text-[28px] md:text-[34px]">Inside the purifier</h2>
          <p className="text-[17px] text-soft-foreground">7 to 9 stages, depending on model. Here is what they do.</p>
        </div>
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {STAGE_GROUPS.map((g, n) => <Job key={g.title} g={g} n={n} />)}
        </ol>
      </div>
    </section>
  )
}

function Job({ g, n }: { g: (typeof STAGE_GROUPS)[number]; n: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const r = ref.current?.getBoundingClientRect()
    const onScreen = !!r && r.top < window.innerHeight && r.bottom > 0
    if (!onScreen && !reduce) setArmed(true)
  }, [reduce])

  return (
    <motion.li
      ref={ref}
      initial={false}
      animate={armed && !inView ? 'hidden' : 'shown'}
      className="relative pl-9 lg:pl-0 lg:pt-9"
    >
      {/* water line: vertical on phones, horizontal on desktop */}
      <svg aria-hidden viewBox="0 0 2 100" preserveAspectRatio="none" className={`absolute left-[11px] ${n < STAGE_GROUPS.length - 1 ? "-bottom-4" : "bottom-0"} top-0 w-0.5 text-copper lg:hidden`}>
        <motion.path d="M1 0 V100" stroke="currentColor" strokeWidth={2} fill="none" variants={line} />
      </svg>
      <svg aria-hidden viewBox="0 0 100 2" preserveAspectRatio="none" className={`absolute left-0 top-[11px] hidden h-0.5 text-copper lg:block ${n < STAGE_GROUPS.length - 1 ? "w-[calc(100%+1.5rem)]" : "w-full"}`}>
        <motion.path d="M0 1 H100" stroke="currentColor" strokeWidth={2} fill="none" variants={line} />
      </svg>
      <span aria-hidden className="absolute left-[6px] top-7 size-3 rounded-full border-2 border-copper bg-card lg:left-0 lg:top-[6px]" />

      <div className="h-full space-y-3 rounded-2xl border bg-background p-6">
        <p className="font-mono text-[28px] leading-none text-copper tabular">{String(n + 1).padStart(2, '0')}</p>
        <h3 className="text-xl font-medium">{g.title}</h3>
        <p className="text-soft-foreground">{g.line}</p>
        <ul className="flex flex-wrap gap-2 pt-1" aria-label={`${g.title}: stages`}>
          {g.stages.map((s, i) => (
            <motion.li key={s} custom={i} variants={chip} className="rounded-full border px-3 py-1 text-sm">
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.li>
  )
}
