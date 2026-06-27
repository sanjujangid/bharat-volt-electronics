import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  showText?: boolean
  variant?: 'default' | 'light' | 'dark'
}

const SIZES = {
  xs: { icon: 26, wrap: 'gap-1.5', name: 'text-sm',  sub: 'text-[0.48rem]' },
  sm: { icon: 32, wrap: 'gap-2',   name: 'text-base', sub: 'text-[0.52rem]' },
  md: { icon: 40, wrap: 'gap-2.5', name: 'text-lg',  sub: 'text-[0.58rem]' },
  lg: { icon: 50, wrap: 'gap-3',   name: 'text-2xl', sub: 'text-[0.65rem]' },
}

function BoltIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="44" stroke={color} strokeWidth="6.5" fill="none" />
      <path d="M57 16L33 50H50L43 84L67 50H50L57 16Z"
        fill='var(--accent)' stroke='var(--accent)' strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo({ size = 'md', className = '', showText = true, variant = 'default' }: LogoProps) {
  const s = SIZES[size]
  const iconColor = variant === 'light' ? '#ffffff' : variant === 'dark' ? 'var(--primary)' : 'var(--primary)'
  const nameColor = variant === 'light' ? 'text-white' : variant === 'dark' ? 'text-[var(--primary)]' : 'text-[var(--fg)]'
  const subColor  = variant === 'light' ? 'text-white/50' : variant === 'dark' ? 'text-[var(--primary)]/50' : 'text-[var(--fg-muted)]'

  return (
    <div className={cn('flex items-center', s.wrap, className)}>
      <BoltIcon size={s.icon} color={iconColor} />
      {showText && (
        <div className="flex flex-col leading-none select-none">
          <div className={cn('font-display font-bold tracking-tight', s.name)}>
            <span className={nameColor} style={{ fontFamily: 'Manrope, sans-serif' }}>BHARAT </span>
            <span style={{ color: 'var(--accent)', fontFamily: 'Manrope, sans-serif' }}>VOLT</span>
          </div>
          <div className={cn('font-body font-bold tracking-[0.22em] uppercase mt-0.5', s.sub, subColor)}>
            — ELECTRONICS —
          </div>
        </div>
      )}
    </div>
  )
}
