import { cn } from '@/lib/utils'

/**
 * Spark-gap bolt: the bolt cut corner to corner by a hairline gap into two
 * copper shards, light above and deep below. Colours follow the theme.
 */
export const BOLT_UPPER = 'M19.5 1 6 17.1 23.5 12.8Z'
export const BOLT_LOWER = 'M8.5 18.2h5.1L12.5 31l13.6-17.1Z'

export function BoltMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <path d={BOLT_UPPER} style={{ fill: 'var(--copper-light)' }} />
      <path d={BOLT_LOWER} style={{ fill: 'var(--copper-deep)' }} />
    </svg>
  )
}

export default function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span role="img" className={cn('inline-flex items-center gap-3', className)} aria-label="BharatVolt Electronics">
      <BoltMark />
      <span className="flex flex-col gap-1.5 leading-none" aria-hidden="true">
        <span className={cn('text-[18px] font-semibold tracking-[0.14em]', inverted ? 'text-white' : 'text-foreground')}>
          BHARATVOLT
        </span>
        <span
          className={cn(
            'text-[9px] font-medium tracking-[0.5em]',
            inverted ? 'text-white/50' : 'text-muted-foreground',
          )}
        >
          ELECTRONICS
        </span>
      </span>
    </span>
  )
}
