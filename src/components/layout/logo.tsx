import { cn } from '@/lib/utils'

/**
 * Lightning mark: one bolt in two copper facets, light on the left, deep on the
 * right, like a brushed metal edge catching light. Colours follow the theme.
 */
export function BoltMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <defs>
        <clipPath id="bv-bolt-right">
          <path d="M19.5 1 32 1 32 32 12.5 31Z" />
        </clipPath>
      </defs>
      <path d="M19.5 1 5 18.2h8.6L12.5 31 27 12.8h-8.6L19.5 1Z" style={{ fill: 'var(--copper-light)' }} />
      <path
        d="M19.5 1 5 18.2h8.6L12.5 31 27 12.8h-8.6L19.5 1Z"
        clipPath="url(#bv-bolt-right)"
        style={{ fill: 'var(--copper-deep)' }}
      />
    </svg>
  )
}

export default function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)} aria-label="BharatVolt Electronics">
      <BoltMark />
      <span className="flex flex-col items-center leading-none" aria-hidden="true">
        <span className={cn('text-[19px] font-semibold tracking-[-0.01em]', inverted ? 'text-white' : 'text-foreground')}>
          Bharat<span className="text-copper">Volt</span>
        </span>
        <span
          className={cn(
            'mt-1 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.18em]',
            inverted ? 'text-white/55' : 'text-muted-foreground',
          )}
        >
          <span className="h-px w-2.5 bg-current" />
          ELECTRONICS
          <span className="h-px w-2.5 bg-current" />
        </span>
      </span>
    </span>
  )
}
