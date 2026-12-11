import { glanceTiles } from '@/lib/ro'

/** Launch-page numbers: what every model in the range does */
export function GlanceTiles() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3 lg:grid-cols-6">
      {glanceTiles().map(t => (
        <div key={t.label} className="flex flex-col gap-1 bg-card px-5 py-6 md:py-8">
          <dt className="order-2 text-sm text-soft-foreground">{t.label}</dt>
          <dd className="order-1 text-[34px] font-medium leading-none tracking-[-0.03em] tabular lg:text-[44px]">{t.value}</dd>
        </div>
      ))}
    </dl>
  )
}
