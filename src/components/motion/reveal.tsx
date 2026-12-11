'use client'

import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/** One short fade-and-rise when the block first scrolls into view. Use as="li" inside a list. */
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
  const Tag = as
  const M = as === 'li' ? motion.li : motion.div
  if (reduce) return <Tag className={className}>{children}</Tag>
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease, delay }}
    >
      {children}
    </M>
  )
}
