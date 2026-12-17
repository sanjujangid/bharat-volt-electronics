'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * One short fade-and-rise when the block first scrolls into view. Use as="li" inside a list.
 * Server HTML and no-JS show the block as it is; after hydration only blocks still below
 * the screen are hidden (instantly) so they can play in. Reduced motion: never hidden.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const r = ref.current?.getBoundingClientRect()
    if (r && r.top >= window.innerHeight && !reduce) setArmed(true)
  }, [reduce])

  const M = as === 'li' ? motion.li : motion.div
  return (
    <M
      ref={ref as never}
      className={className}
      initial={false}
      animate={armed && !inView
        ? { opacity: 0, y: 10, transition: { duration: 0 } }
        : { opacity: 1, y: 0, transition: { duration: 0.45, ease, delay } }}
    >
      {children}
    </M>
  )
}
