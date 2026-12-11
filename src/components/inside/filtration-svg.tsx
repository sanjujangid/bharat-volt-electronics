'use client'

import { motion, useTransform, type MotionValue } from 'framer-motion'
import { STAGES } from '@/lib/stages'
import { CARTRIDGES } from './layout'

const X = [70, 180, 290]
const Y = [120, 210, 300]
const W = 92
const H = 36

const at = (i: number) => ({ x: X[CARTRIDGES[i].col], y: Y[CARTRIDGES[i].row] })

/** The water path: through each cartridge centre in stage order, turning at the ends of each row */
const PATH = CARTRIDGES.map((_, i) => {
  const { x, y } = at(i)
  if (i === 0) return `M 24 ${y} L ${x} ${y}`
  const prev = at(i - 1)
  if (prev.y === y) return `L ${x} ${y}`
  const edge = prev.x > 180 ? 336 : 24
  return `L ${edge} ${prev.y} L ${edge} ${y} L ${x} ${y}`
}).join(' ') + ` L 336 ${Y[2]}`

/**
 * Flat twin of the 3D scene: shown where 3D does not run, and under the canvas
 * until its first frame, so the box is never empty.
 */
export function FiltrationSvg({ active, progress }: { active: number; progress: MotionValue<number> }) {
  // framer draws the line through pathLength; React does not re-render on scroll
  const drawn = useTransform(progress, v => Math.min(Math.max(v, 0), 1))
  return (
    <svg viewBox="0 0 360 400" role="img" aria-label={`Purification stage ${active + 1} of ${STAGES.length}: ${STAGES[active].name}`} className="size-full">
      <rect x="8" y="40" width="344" height="330" rx="36" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d={PATH} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <motion.path
        d={PATH}
        fill="none"
        stroke="var(--copper)"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ pathLength: drawn }}
      />
      {CARTRIDGES.map((_, i) => {
        const { x, y } = at(i)
        const done = i < active
        const on = i === active
        return (
          <g key={i}>
            <rect
              x={x - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2}
              fill={on ? 'var(--copper)' : 'var(--card)'}
              stroke={on || done ? 'var(--copper)' : 'currentColor'}
              strokeOpacity={on || done ? 1 : 0.18}
              strokeWidth="1.5"
              style={{ transition: 'fill 300ms var(--ease)' }}
            />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-plex-mono)" fill={on ? 'var(--primary-foreground)' : 'currentColor'} fillOpacity={on ? 1 : 0.6}>
              {String(i + 1).padStart(2, '0')}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
