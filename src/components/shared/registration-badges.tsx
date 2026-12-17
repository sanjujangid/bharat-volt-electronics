import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { registrations } from '@/config/site'
import { cn } from '@/lib/utils'

/**
 * GST and Udyam registrations as plain badges, each with a link to the
 * government page where a customer can check the number themselves.
 * No government emblem or ministry logo: those are not ours to use.
 */
export function RegistrationBadges({ className }: { className?: string }) {
  return (
    <ul aria-label="Business registrations" className={cn('flex flex-col gap-2 sm:flex-row sm:flex-wrap', className)}>
      {registrations.map(r => (
        <li key={r.number} className="flex items-start gap-3 rounded-xl border border-current/15 px-4 py-3">
          <ShieldCheck className="mt-0.5 size-[18px] shrink-0 text-copper" strokeWidth={1.5} aria-hidden="true" />
          <div className="min-w-0 space-y-0.5 text-sm">
            <p>
              <span className="font-medium">{r.label}</span>
              <span className="opacity-70">, {r.detail}</span>
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-xs tracking-wide tabular select-all">{r.number}</span>
              <a
                href={r.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tap inline-flex items-center gap-0.5 text-xs underline-offset-4 opacity-80 hover:underline hover:opacity-100"
              >
                Verify<span className="sr-only"> {r.number} on the government site</span>
                <ArrowUpRight className="size-3" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
