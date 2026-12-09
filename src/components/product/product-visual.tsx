import type { Visual } from '@/content/products'
import { BOLT_LOWER, BOLT_UPPER } from '@/components/layout/logo'
import { cn } from '@/lib/utils'

const EDGE = { stroke: 'var(--foreground)', strokeOpacity: 0.14, strokeWidth: 1.5 }

/**
 * Flat drawing of the RO machines, shown only where WebGL is unavailable.
 * Bodies carry a hairline edge so a white unit still reads on a light page.
 */
export function ProductVisual({ visual, label, className }: { visual: Visual; label: string; className?: string }) {
  return (
    <div className={cn('relative aspect-[4/3] w-full overflow-hidden bg-secondary', className)}>
      <svg viewBox="0 0 400 300" role="img" aria-label={label} className="absolute inset-0 size-full">
        <ellipse cx="200" cy="272" rx="80" ry="7" fill="currentColor" opacity="0.08" />
        {visual.kind === 'cabinet' ? <CabinetDrawing finish={visual.finish} /> : visual.kind === 'ro' ? <RODrawing body={visual.body} model={visual.model} /> : null}
      </svg>
    </div>
  )
}

function RODrawing({ body, model }: { body: 'white' | 'graphite' | 'copper'; model: string }) {
  const shell = body === 'white' ? '#f1f1ee' : '#3a3c41'
  const trim = body === 'copper' ? '#c0703e' : '#b9bdc2'
  return (
    <g>
      <rect x="140" y="40" width="120" height="104" rx="18" fill={shell} {...EDGE} />
      <rect x="150" y="50" width="100" height="82" rx="10" fill="#08090a" />
      <g transform="translate(160 78) scale(0.42)">
        <path d={BOLT_UPPER} fill="#f2a36f" />
        <path d={BOLT_LOWER} fill="#c4622e" />
      </g>
      <text x="176" y="90" fontSize="11" fontWeight="600" letterSpacing="1.6" fill="#f1efec">BHARATVOLT</text>
      <text x="200" y="110" textAnchor="middle" fontSize="7" letterSpacing="2.4" fill="#a9a6a1">{model.toUpperCase()}</text>
      <rect x="140" y="142" width="120" height="4" fill={trim} />
      <rect x="140" y="146" width="120" height="80" rx="6" fill={shell} {...EDGE} />
      <rect x="150" y="150" width="100" height="70" rx="5" fill="#15171a" />
      {[172, 200, 228].map((x, i) => (
        <rect key={x} x={x - 10} y="158" width="20" height="58" rx="9" fill={i === 1 ? '#2a2b2e' : '#e6e3dc'} opacity="0.85" />
      ))}
      <rect x="140" y="224" width="120" height="22" rx="10" fill={shell} {...EDGE} />
      <path d="M200 246v10q0 6 5 8" stroke={trim} strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  )
}

function CabinetDrawing({ finish }: { finish: 'white' | 'black' | 'blue' }) {
  const shell = finish === 'white' ? '#f1f1ee' : finish === 'black' ? '#141416' : '#1d4fb8'
  const ink = finish === 'white' ? '#2c3440' : '#eef1f5'
  return (
    <g>
      {/* clear cover with filters and the blue wave */}
      <rect x="128" y="44" width="144" height="86" rx="22" fill="#ffffff" fillOpacity="0.08" {...EDGE} />
      {[[150, 62, 70], [228, 62, 34], [150, 86, 70], [228, 86, 34], [168, 108, 90]].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="14" rx="7" fill={i === 1 ? '#c0703e' : '#e6e3dc'} />
      ))}
      <path d="M130 112c50 4 90-30 140-34v12c-50 6-90 36-140 34z" fill="#2f6fe8" />
      <rect x="130" y="130" width="140" height="4" fill="#c9ced4" />
      {/* cabinet */}
      <rect x="126" y="134" width="148" height="128" rx="14" fill={shell} {...EDGE} />
      <text x="184" y="170" textAnchor="end" fontSize="13" fontStyle="italic" fontWeight="600" fill={ink}>Royal</text>
      <rect x="188" y="158" width="38" height="16" rx="4" fill={finish === 'blue' ? '#f4f6fa' : '#1f5fd6'} />
      <text x="207" y="170" textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="700" fill={finish === 'blue' ? '#1f5fd6' : '#ffffff'}>Blue</text>
      {[0, 1, 2, 3, 4, 5].map(i => (
        <g key={i}>
          <circle cx="142" cy={152 + i * 15} r="3.5" fill={finish === 'blue' ? '#9cc3ff' : '#1f5fd6'} />
          <rect x="250" y={146 + i * 15} width="14" height="11" rx="2" fill="none" stroke={ink} strokeOpacity="0.4" />
        </g>
      ))}
      <path d="M200 214v12q0 6 6 8" stroke="#d6dade" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  )
}
