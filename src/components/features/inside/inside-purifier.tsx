'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { JOURNEY } from '@/domain/stages'
import { countBetween } from '@/lib/count'
import { Glass } from './glass'

/**
 * "Inside the purifier": the water's journey in five stops, one glass that clears as it goes.
 * Normal scroll, no pinning. From lg up the big glass sits in a sticky column and follows the
 * stop crossing the middle of the screen; on phones each stop carries its own small glass.
 * Server HTML and no-JS show every stop complete, with the big glass at stop 00. After
 * hydration, only stops still off-screen are hidden (instantly) so they can play in; stops
 * already on screen, and everything under reduced motion, stay as they are.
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
  const [active, setActive] = useState(0)

  return (
    <section id="inside" aria-labelledby="inside-title" className="border-y bg-card py-20 md:py-24">
      <div className="container-page">
        <div className="mb-10 max-w-xl space-y-3">
          <h2 id="inside-title" className="text-[28px] md:text-[34px]">Inside the purifier</h2>
          <p className="text-[17px] text-soft-foreground">7 to 9 stages, depending on model. Here is what they do.</p>
        </div>
        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="hidden lg:block">
            <div aria-hidden="true" className="flex flex-col items-center gap-5 rounded-2xl border bg-background p-8 lg:sticky lg:top-24">
              <Glass size="lg" state={active} className="w-44" />
              <Readout active={active} />
            </div>
          </div>
          <div>
            <ol className="space-y-4 lg:space-y-6">
              {JOURNEY.map((s, i) => <Stop key={s.n} s={s} i={i} onActive={setActive} />)}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground">Example readings. Your water is different, and your technician tests yours.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The TDS figure under the big glass: counts from the last reading to this stop's, or jumps under reduced motion */
function Readout({ active }: { active: number }) {
  const reduce = useReducedMotion()
  const tds = JOURNEY[active].tds
  const [shown, setShown] = useState(tds)
  const from = useRef(tds)

  useEffect(() => {
    if (reduce) return
    const start = from.current
    const c = animate(0, 1, { duration: 0.6, onUpdate: t => { const v = countBetween(start, tds, t); from.current = v; setShown(v) } })
    return () => c.stop()
  }, [tds, reduce])

  return (
    <div className="text-center">
      <p className="font-mono text-[28px] leading-none tabular">TDS {reduce ? tds : shown} ppm</p>
      <p className="mt-2 text-sm text-muted-foreground">{JOURNEY[active].n} · {JOURNEY[active].title}</p>
    </div>
  )
}

function Stop({ s, i, onActive }: { s: (typeof JOURNEY)[number]; i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const centred = useInView(ref, { margin: '-50% 0px -50% 0px' })
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const r = ref.current?.getBoundingClientRect()
    const onScreen = !!r && r.top < window.innerHeight && r.bottom > 0
    if (!onScreen && !reduce) setArmed(true)
  }, [reduce])

  useEffect(() => {
    if (centred) onActive(i)
  }, [centred, i, onActive])

  const waiting = armed && !inView
  const last = i === JOURNEY.length - 1

  return (
    <motion.li ref={ref} data-stop={i} initial={false} animate={waiting ? 'hidden' : 'shown'} className="relative pl-9 lg:pl-0">
      {/* water line and dot: phones only */}
      <svg aria-hidden viewBox="0 0 2 100" preserveAspectRatio="none" className={`absolute left-[11px] ${last ? 'bottom-0' : '-bottom-4'} top-0 w-0.5 text-copper lg:hidden`}>
        <motion.path d="M1 0 V100" stroke="currentColor" strokeWidth={2} fill="none" variants={line} />
      </svg>
      <span aria-hidden className="absolute left-[6px] top-7 size-3 rounded-full border-2 border-copper bg-card lg:hidden" />

      <div className="space-y-3 rounded-2xl border bg-background p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div className="journey-lift order-last ml-auto shrink-0 lg:hidden">
            <Glass size="sm" state={waiting ? Math.max(i - 1, 0) : i} className="w-14" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[28px] leading-none text-copper tabular">{s.n}</p>
            <h3 className="text-xl font-medium">{s.title}</h3>
          </div>
        </div>
        <p className="text-soft-foreground">{s.line}</p>
        {s.chips.length > 0 && (
          <ul className="flex flex-wrap gap-2 pt-1" aria-label={`${s.title}: stages`}>
            {s.chips.map((c, k) => (
              <motion.li key={c} custom={k} variants={chip} className="rounded-full border px-3 py-1 text-sm">
                {c}
              </motion.li>
            ))}
          </ul>
        )}
        <p className="font-mono text-sm text-muted-foreground tabular">{s.reading}</p>
      </div>
    </motion.li>
  )
}
