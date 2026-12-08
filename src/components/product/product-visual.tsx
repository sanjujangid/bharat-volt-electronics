import { useId } from 'react'
import type { ChimneyVisual, StoveVisual } from '@/content/products'
import { cn } from '@/lib/utils'

/**
 * Drawn from the product's own specs (width, glass, burners, top), so each
 * card shows the actual configuration. Replaced by a photo when one exists.
 */
export function ProductVisual({
  visual,
  label,
  className,
}: {
  visual: ChimneyVisual | StoveVisual
  label: string
  className?: string
}) {
  return (
    <div className={cn('relative aspect-[4/3] w-full overflow-hidden bg-secondary', className)}>
      {visual.kind === 'chimney' ? <Chimney v={visual} label={label} /> : <Stove v={visual} label={label} />}
    </div>
  )
}

function Chimney({ v, label }: { v: ChimneyVisual; label: string }) {
  const id = useId().replace(/:/g, '')
  const w = v.width === 60 ? 168 : v.width === 75 ? 204 : 240
  const cx = 200
  const x0 = cx - w / 2
  const hoodTop = 128
  const hoodBottom = 186
  const isT = v.shape === 't'

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          <stop offset="0" stopColor="#c9ced6" />
          <stop offset="0.45" stopColor="#f3f5f8" />
          <stop offset="0.7" stopColor="#dfe3e9" />
          <stop offset="1" stopColor="#b9bfc8" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a3240" />
          <stop offset="1" stopColor="#121721" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--viz-wall-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--viz-wall-b)' }} />
        </linearGradient>
      </defs>

      {/* wall tiles */}
      <rect width="400" height="300" fill={`url(#${id}w)`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 50} x2={i * 50} y1="0" y2="236" style={{ stroke: 'var(--viz-line)' }} />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`h${i}`} x1="0" x2="400" y1={i * 50 + 36} y2={i * 50 + 36} style={{ stroke: 'var(--viz-line)' }} />
      ))}

      {/* duct */}
      <rect x={cx - 26} y="0" width="52" height={hoodTop + 2} fill={`url(#${id}s)`} />
      <rect x={cx - 26} y="0" width="52" height={hoodTop + 2} fill="none" stroke="#0f172a" strokeOpacity="0.08" />

      {isT ? (
        <>
          <rect x={x0} y={hoodBottom - 26} width={w} height="26" rx="3" fill={`url(#${id}s)`} stroke="#0f172a" strokeOpacity="0.1" />
          <rect x={cx - 34} y={hoodTop - 8} width="68" height={hoodBottom - hoodTop - 18} fill={`url(#${id}s)`} stroke="#0f172a" strokeOpacity="0.08" />
        </>
      ) : v.glass ? (
        <>
          <path d={`M${cx - 40} ${hoodTop} H${cx + 40} L${x0 + w} ${hoodBottom - 14} H${x0} Z`} fill={`url(#${id}s)`} stroke="#0f172a" strokeOpacity="0.1" />
          {v.glass === 'three' ? (
            [0, 1, 2].map(i => (
              <rect key={i} x={x0 + i * (w / 3) + (i ? 2 : 0)} y={hoodBottom - 40} width={w / 3 - (i === 1 ? 4 : 2)} height="40" rx="2" fill={`url(#${id}g)`} />
            ))
          ) : (
            <rect x={x0} y={hoodBottom - 40} width={w} height="40" rx="2" fill={`url(#${id}g)`} />
          )}
          <path d={`M${x0 + 18} ${hoodBottom - 36} l40 0 l-18 26 l-30 0 Z`} fill="#ffffff" opacity="0.06" />
        </>
      ) : (
        <path d={`M${cx - 40} ${hoodTop} H${cx + 40} L${x0 + w} ${hoodBottom - 12} V${hoodBottom} H${x0} V${hoodBottom - 12} Z`} fill={`url(#${id}s)`} stroke="#0f172a" strokeOpacity="0.1" />
      )}

      {/* control strip */}
      <rect x={x0} y={hoodBottom} width={w} height="6" fill="#0f172a" opacity="0.85" />
      {[0, 1, 2, 3].map(i => (
        <circle key={i} cx={x0 + w - 18 - i * 12} cy={hoodBottom + 3} r="1.6" style={{ fill: i === 3 ? 'var(--gold)' : '#94a3b8' }} />
      ))}

      {/* counter */}
      <rect x="0" y="236" width="400" height="64" style={{ fill: 'var(--viz-counter)' }} />
      <rect x="0" y="236" width="400" height="3" style={{ fill: 'var(--viz-counter-edge)' }} />
      <ellipse cx={cx} cy="240" rx={w * 0.42} ry="3" fill="#0f172a" opacity="0.08" />
      <text x="16" y="284" fontFamily="ui-monospace, monospace" fontSize="11" style={{ fill: 'var(--viz-label)' }}>{v.width} cm</text>
    </svg>
  )
}

function Stove({ v, label }: { v: StoveVisual; label: string }) {
  const id = useId().replace(/:/g, '')
  const glass = v.top === 'glass'
  const W = v.burners === 2 ? 248 : v.burners === 3 ? 300 : 320
  const H = v.burners === 4 ? 176 : 150
  const x0 = 200 - W / 2
  const y0 = 46

  const pos: [number, number, number][] =
    v.burners === 2
      ? [[0.3, 0.45, 30], [0.7, 0.45, 30]]
      : v.burners === 3
        ? [[0.2, 0.45, 26], [0.5, 0.45, 32], [0.8, 0.45, 26]]
        : [[0.27, 0.3, 24], [0.73, 0.3, 28], [0.27, 0.68, 28], [0.73, 0.68, 24]]

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}t`} x1="0" x2="1" y1="0" y2="1">
          {glass ? (
            <>
              <stop offset="0" stopColor="#2b3442" />
              <stop offset="1" stopColor="#10151e" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#eef1f4" />
              <stop offset="0.5" stopColor="#d5dae1" />
              <stop offset="1" stopColor="#c3c9d2" />
            </>
          )}
        </linearGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0" stopColor="#5a4426" />
          <stop offset="0.55" stopColor="#c9a46a" />
          <stop offset="0.8" stopColor="#8f6c3c" />
          <stop offset="1" stopColor="#6b5030" />
        </radialGradient>
      </defs>

      <rect width="400" height="300" style={{ fill: 'var(--viz-wall-b)' }} />
      <ellipse cx="200" cy={y0 + H + 34} rx={W * 0.5} ry="8" fill="#0f172a" opacity="0.08" />

      {/* body */}
      <rect x={x0} y={y0} width={W} height={H + 26} rx="10" fill={glass ? '#1a1f29' : '#b7bec8'} />
      <rect x={x0} y={y0} width={W} height={H} rx="10" fill={`url(#${id}t)`} />
      {glass && <path d={`M${x0 + 20} ${y0 + 8} l70 0 l-40 ${H - 16} l-40 0 Z`} fill="#ffffff" opacity="0.05" />}

      {pos.map(([px, py, r], i) => {
        const x = x0 + W * px
        const y = y0 + H * py
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r + 8} fill="#0b0f16" opacity={glass ? 0.5 : 0.18} />
            <circle cx={x} cy={y} r={r} fill={`url(#${id}b)`} />
            <circle cx={x} cy={y} r={r * 0.42} fill="#2a2116" />
            {[0, 60, 120].map(a => (
              <line
                key={a}
                x1={x + Math.cos((a * Math.PI) / 180) * (r + 12)}
                y1={y + Math.sin((a * Math.PI) / 180) * (r + 12)}
                x2={x - Math.cos((a * Math.PI) / 180) * (r + 12)}
                y2={y - Math.sin((a * Math.PI) / 180) * (r + 12)}
                stroke="#0b0f16"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
          </g>
        )
      })}

      {/* knobs */}
      {Array.from({ length: v.burners }).map((_, i) => {
        const x = x0 + (W / (v.burners + 1)) * (i + 1)
        const y = y0 + H + 13
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="8" fill={glass ? '#2c3442' : '#e9ecf0'} stroke="#0f172a" strokeOpacity="0.25" />
            <line x1={x} y1={y - 6} x2={x} y2={y - 1} stroke={glass ? '#cbd5e1' : '#334155'} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )
      })}
      <text x="16" y="284" fontFamily="ui-monospace, monospace" fontSize="11" style={{ fill: 'var(--viz-label)' }}>
        {v.burners} burners · {glass ? 'glass' : 'steel'}
      </text>
    </svg>
  )
}
