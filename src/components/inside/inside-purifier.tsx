'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { canUse3D, stageAt, STAGES } from '@/lib/stages'
import { cn } from '@/lib/utils'
import { FiltrationSvg } from './filtration-svg'

const FiltrationScene = dynamic(() => import('./filtration-scene'), { ssr: false })

function probeWebGL() {
  try {
    const c = document.createElement('canvas')
    const ctx = c.getContext('webgl2') || c.getContext('webgl')
    ctx?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!ctx
  } catch {
    return false
  }
}

/**
 * "Inside the purifier": a pinned section where scrolling walks the water
 * through every stage. The SVG is always there; the 3D canvas loads only when
 * the section is about a screen away, on devices that will run it well, and
 * fades in over the SVG after its first frame.
 */
export function InsidePurifier() {
  const root = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  const [want3D, setWant3D] = useState(false)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [lost, setLost] = useState(false)

  // React re-renders only when the stage changes; the SVG line follows scroll on its own
  useMotionValueEvent(scrollYProgress, 'change', v => setActive(stageAt(v, STAGES.length)))

  // decided only once the section is near, so visitors who never scroll this far never open a GPU context
  useEffect(() => {
    if (!near) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only capabilities once the section is near
    setWant3D(canUse3D({ webgl: probeWebGL, reducedMotion: reduce, saveData: !!nav.connection?.saveData, deviceMemory: nav.deviceMemory }))
  }, [near, reduce])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '100% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const show3D = want3D && near && !lost

  return (
    <section ref={root} id="inside" aria-labelledby="inside-title" className="relative border-y bg-card" style={{ height: `${STAGES.length * 55}svh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-64px)] flex-col overflow-hidden">
        <div className="container-page flex h-full flex-col gap-4 py-6 lg:grid lg:grid-cols-[58%_1fr] lg:items-center lg:gap-12 lg:py-12">
          <div className="relative h-[46svh] shrink-0 lg:h-full">
            <div className={cn('absolute inset-0 text-foreground transition-opacity duration-500', show3D && ready && 'opacity-0')}>
              <FiltrationSvg active={active} progress={scrollYProgress} />
            </div>
            {show3D && (
              <div className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
                <FiltrationScene active={active} progress={scrollYProgress} onReady={() => setReady(true)} onLost={() => setLost(true)} />
              </div>
            )}
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-none">
            <div className="space-y-1">
              <h2 id="inside-title" className="text-[26px] md:text-[34px]">Inside the purifier</h2>
              <p className="text-soft-foreground">7 to 9 stages, depending on model</p>
            </div>
            {/* phones: the active stage only */}
            <div className="lg:hidden" aria-live="polite">
              <p className="font-mono text-sm text-copper tabular">{String(active + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}</p>
              <p className="text-xl font-medium">{STAGES[active].name}</p>
              <p className="text-soft-foreground">{STAGES[active].does}</p>
            </div>
            {/* desktop: the full list, active stage in copper */}
            <ol className="hidden space-y-1 lg:block">
              {STAGES.map((s, i) => (
                <li key={s.name} aria-current={i === active ? 'step' : undefined} className={cn('rounded-lg px-3 py-1.5 transition-colors duration-300', i === active ? 'bg-tint' : '')}>
                  <p className={cn('flex gap-3 text-[15px]', i === active ? 'text-copper' : i < active ? 'text-foreground' : 'text-muted-foreground')}>
                    <span className="font-mono tabular">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-medium">{s.name}</span>
                  </p>
                  {i === active && <p className="pl-8 text-sm text-soft-foreground">{s.does}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
