'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { GLASS_STATES } from '@/domain/stages'

/**
 * A glass of water at one stop of the journey. Each layer fades (opacity only) to
 * the level GLASS_STATES gives for the stop. Particle layers sit in a plain
 * <g className="journey-drift"> so the CSS parallax and framer never share a transform.
 * Coordinates are fixed so server and client markup match.
 */
const LARGE: [number, number][] = [[44, 118], [70, 132], [58, 92], [80, 106]]
const DOTS: [number, number][] = [[38, 70], [52, 62], [66, 76], [80, 66], [46, 100], [74, 90], [40, 134], [62, 114], [84, 126], [54, 140], [70, 56], [36, 112]]
const SPARKLES: [number, number][] = [[46, 80], [74, 100], [58, 130]]

const OUTLINE = 'M22 20 L98 20 L90 146 Q89.5 152 84 152 L36 152 Q30.5 152 30 146 Z'
const WATER = 'M23.5 44 L96.5 44 L90 146 Q89.5 152 84 152 L36 152 Q30.5 152 30 146 Z'

export function Glass({ state, size, className }: { state: number; size: 'lg' | 'sm'; className?: string }) {
  const reduce = useReducedMotion()
  const s = GLASS_STATES[state]
  const t = { duration: reduce ? 0 : 0.6 }
  const layer = (opacity: number) => ({ initial: false as const, animate: { opacity }, transition: t })

  return (
    <svg aria-hidden="true" data-glass={size} data-state={state} viewBox="0 0 120 160" className={className}>
      <path d={WATER} fill="var(--tint)" />
      <motion.g {...layer(s.murky)}>
        <path d={WATER} fill="var(--water-murky)" />
      </motion.g>
      <g className="journey-drift">
        <motion.g {...layer(s.large)} fill="var(--muted-foreground)">
          {LARGE.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} />)}
        </motion.g>
      </g>
      <g className="journey-drift">
        <motion.g {...layer(s.dots)} fill="var(--muted-foreground)">
          {DOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.3} />)}
        </motion.g>
      </g>
      <g className="journey-drift">
        <motion.g {...layer(s.sparkles)} stroke="var(--primary)" strokeWidth={1.6} strokeLinecap="round">
          {SPARKLES.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 4} V${y + 4} M${x - 4} ${y} H${x + 4}`} />)}
        </motion.g>
      </g>
      <motion.g {...layer(s.check)} fill="none" stroke="var(--primary)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <circle cx={92} cy={30} r={14} fill="var(--card)" strokeWidth={2} />
        <path d="M85 30 L90 35 L99 25" />
      </motion.g>
      <path d={OUTLINE} fill="none" stroke="color-mix(in oklab, var(--foreground) 30%, transparent)" strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  )
}
