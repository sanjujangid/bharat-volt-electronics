import { Check, Minus } from 'lucide-react'
import { pickPlans, type Plan } from '@/content/plans'
import { cn } from '@/lib/utils'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { planEnquiryLabel } from '@/domain/ro'

/** The service plans asked for, the only prices on the site. The grid follows the count. */
export function PlanCards({ slugs }: { slugs: Plan['slug'][] }) {
  const plans = pickPlans(slugs)
  return (
    <ul className={cn('grid gap-4', plans.length === 1 && 'max-w-xl', plans.length === 2 && 'md:grid-cols-2', plans.length >= 3 && 'lg:grid-cols-3')}>
      {plans.map(p => (
        <li key={p.slug} className="flex flex-col gap-6 rounded-2xl border bg-card p-6 md:p-8">
          <div className="space-y-2">
            <h3 className="text-lg">{p.name}</h3>
            <p className="flex items-baseline gap-1">
              <span className="text-[44px] font-medium leading-none tracking-[-0.03em] tabular">{p.price}</span>
              <span className="text-soft-foreground">{p.period}</span>
            </p>
            {p.commitment && <Commitment c={p.commitment} />}
            {p.gstIncluded && <p className="text-xs text-muted-foreground">Including GST</p>}
            {p.note && <p className="font-mono text-xs text-copper">{p.note}</p>}
          </div>
          <p className="text-[15px] text-soft-foreground">{p.bestFor ? `Best for ${p.bestFor.charAt(0).toLowerCase()}${p.bestFor.slice(1)}.` : p.line}</p>
          <ul className="space-y-2 text-[15px]">
            {p.includes.map(x => (
              <li key={x} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-copper" strokeWidth={2} aria-hidden="true" />{x}</li>
            ))}
          </ul>
          <div className="space-y-2 border-t pt-4">
            <p className="text-xs font-medium text-muted-foreground">Not included</p>
            <ul className="space-y-1.5 text-sm text-soft-foreground">
              {p.excludes.map(x => (
                <li key={x} className="flex gap-2.5"><Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />{x}</li>
              ))}
            </ul>
          </div>
          <EnquireButton product={planEnquiryLabel(p)} className="mt-auto w-full">Start this plan</EnquireButton>
        </li>
      ))}
    </ul>
  )
}

/** "or ₹399/month on a 12-month plan" */
function Commitment({ c }: { c: NonNullable<Plan['commitment']> }) {
  return (
    <p className="text-[15px] text-soft-foreground">
      or <span className="font-medium tabular text-foreground">{c.price}</span>{c.period} {c.term}
    </p>
  )
}

/** One plan in brief: name, price with period, note and "Start this plan" */
export function PlanCompact({ slug }: { slug: Plan['slug'] }) {
  const [p] = pickPlans([slug])
  return (
    <div className="mt-4 flex flex-wrap items-end justify-between gap-4 rounded-xl border bg-card p-5">
      <div className="space-y-1">
        <p className="font-medium text-foreground">{p.name}</p>
        <p className="flex items-baseline gap-1">
          <span className="text-[28px] font-medium leading-none tracking-[-0.02em] tabular text-foreground">{p.price}</span>
          <span className="text-soft-foreground">{p.period}</span>
        </p>
        {p.commitment && <Commitment c={p.commitment} />}
        {p.gstIncluded && <p className="text-xs text-muted-foreground">Including GST</p>}
        {p.note && <p className="font-mono text-xs text-copper">{p.note}</p>}
      </div>
      <EnquireButton product={planEnquiryLabel(p)} variant="outline">Start this plan</EnquireButton>
    </div>
  )
}
