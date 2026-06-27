import { cn } from '@/lib/utils'

export function StatCard({ title, value, sub, trend, trendValue, icon: Icon, iconColor, iconBg }: any) {
  return (
    <div className="card-base p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className={cn('p-2 rounded-lg', iconBg, iconColor)}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="text-sm font-medium text-[var(--fg)]">{title}</div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-[var(--fg-muted)]">{sub}</div>
    </div>
  )
}

export function StatusBadge({ status }: any) {
  return <span className="px-2 py-0.5 rounded text-xs">{status}</span>
}
