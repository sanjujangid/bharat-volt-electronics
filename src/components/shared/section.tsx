import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/reveal'

export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn('py-20 md:py-24', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}

export function SectionHeader({
  title,
  lead,
  action,
  className,
}: {
  title: string
  lead?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-4', className)}>
      <Reveal className="max-w-xl space-y-3">
        <h2 className="text-[28px] md:text-[34px]">{title}</h2>
        {lead && <p className="text-[17px] text-soft-foreground">{lead}</p>}
      </Reveal>
      {/* the action is a link people need before JS loads, so it never sits in the Reveal */}
      {action}
    </div>
  )
}

export function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="border-b bg-card">
      <div className="container-page py-14 md:py-20">
        {/* no Reveal: the headline is the page's first paint and must not wait for JS */}
        <div className="max-w-2xl space-y-4">
          <h1 className="text-[36px] tracking-[-0.02em] md:text-[48px]">{title}</h1>
          {lead && <p className="text-[17px] text-soft-foreground md:text-lg">{lead}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-2xl space-y-4 text-[16px] leading-relaxed text-soft-foreground [&_h2]:pt-6 [&_h2]:text-xl [&_h2]:text-foreground [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
      {children}
    </div>
  )
}
