import type { Visual } from '@/content/products'
import { cn } from '@/lib/utils'

/**
 * Flat drawing for products without a photo (the BharatVolt RO line), shown
 * on cards and where WebGL is unavailable. Other families always have photos.
 */
export function ProductVisual({ visual, label, className }: { visual: Visual; label: string; className?: string }) {
  const ro = visual.kind === 'ro' ? visual : null
  const shell = ro?.body === 'white' ? '#efeeea' : '#2b2c30'
  const trim = ro?.body === 'copper' ? 'var(--copper)' : '#b9bdc2'
  return (
    <div className={cn('relative aspect-[4/3] w-full overflow-hidden bg-secondary', className)}>
      <svg viewBox="0 0 400 300" role="img" aria-label={label} className="absolute inset-0 size-full">
        <ellipse cx="200" cy="272" rx="78" ry="7" fill="currentColor" opacity="0.08" />
        <rect x="140" y="40" width="120" height="104" rx="18" fill={shell} />
        <rect x="150" y="50" width="100" height="82" rx="10" fill="#08090a" />
        <text x="200" y="86" textAnchor="middle" fontSize="15" fontWeight="600" fill="#f1efec">
          Bharat<tspan fill="var(--copper-light)">Volt</tspan>
        </text>
        <text x="200" y="104" textAnchor="middle" fontSize="7" letterSpacing="2.4" fill="#a9a6a1">
          {(ro?.model ?? '').toUpperCase()}
        </text>
        <rect x="140" y="142" width="120" height="4" fill={trim} />
        <rect x="140" y="146" width="120" height="80" rx="6" fill={shell} />
        <rect x="150" y="150" width="100" height="70" rx="5" fill="#15171a" />
        {[172, 200, 228].map((x, i) => (
          <rect key={x} x={x - 10} y="158" width="20" height="58" rx="9" fill={i === 1 ? '#2a2b2e' : '#e6e3dc'} opacity="0.85" />
        ))}
        <rect x="140" y="224" width="120" height="22" rx="10" fill={shell} />
        <path d="M200 246v10q0 6 5 8" stroke={trim} strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}
