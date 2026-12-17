'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Cylinder, Droplets, Gauge, ShieldCheck, Zap, type LucideIcon } from 'lucide-react'
import { specStats } from '@/domain/ro'
import { countAt } from '@/lib/count'
import { cn } from '@/lib/utils'

const ICONS: LucideIcon[] = [Droplets, Gauge, Cylinder, Zap, ShieldCheck]
// five cards fill the grid with no empty cell: 2+2+1 wide on phones, 3 over 2 on desktop
const SPAN = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'col-span-2 lg:col-span-3']

/**
 * What every model gives you: one hero number, then five stat cards on an ink band.
 * Server HTML carries the final numbers; the count-up runs once on the client, and only
 * when the band scrolls into view (not when it is already on screen at load) with motion allowed.
 */
export function SpecBand() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const visibleAtMount = useRef(true)
  const [t, setT] = useState(1)

  useEffect(() => {
    const r = ref.current?.getBoundingClientRect()
    visibleAtMount.current = !!r && r.top < window.innerHeight && r.bottom > 0
    // wait at 0 while still off-screen, so the count never snaps from the final number in view
    if (!visibleAtMount.current && !reduce) setT(0)
  }, [reduce])

  useEffect(() => {
    if (!inView || visibleAtMount.current || reduce) return
    const c = animate(0, 1, { duration: 1, ease: 'easeOut', onUpdate: setT })
    return () => c.stop()
  }, [inView, reduce])

  const [hero, ...rest] = specStats()

  return (
    <section ref={ref} aria-labelledby="spec-title" className="bg-ink py-20 text-white md:py-24">
      <div className="container-page">
        <h2 id="spec-title" className="text-[28px] md:text-[34px]">What every model gives you</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:items-center lg:gap-14">
          <dl className="flex flex-col gap-3">
            <dt className="order-2 text-white/75">{hero.label}</dt>
            <dd className="order-1 flex items-baseline gap-3 whitespace-nowrap leading-none">
              <span className="text-[72px] font-medium tracking-[-0.04em] tabular lg:text-[96px]">{countAt(hero.value, t)}</span>
              <span className="text-[28px] text-copper-light lg:text-[36px]">{hero.unit}</span>
            </dd>
          </dl>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:grid-cols-6">
            {rest.map((s, i) => {
              const Icon = ICONS[i]
              return (
                <div key={s.label} className={cn('flex flex-col gap-3 bg-ink px-4 py-5 sm:px-5 md:py-6', SPAN[i])}>
                  <Icon aria-hidden className="size-5 text-copper-light" />
                  <dt className="order-3 text-sm text-white/75">{s.label}</dt>
                  <dd className="order-2 whitespace-nowrap leading-none">
                    <span className="text-[30px] font-medium tracking-[-0.03em] tabular md:text-[38px]">{countAt(s.value, t)}</span>
                    <span className="ml-1 text-[14px] text-white/75 md:text-[17px]">{s.unit}</span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
        <p className="mt-8 text-sm text-white/75">Approximate figures; your technician sets the purifier to your water.</p>
      </div>
    </section>
  )
}
