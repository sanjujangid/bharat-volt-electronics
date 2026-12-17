import type { Ref } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** What a form turns into once WhatsApp has opened: a note and a way to open it again. Takes focus via ref. */
export function SentPanel({ ref, url, title, text, className }: { ref: Ref<HTMLDivElement>; url: string; title?: string; text: string; className?: string }) {
  return (
    <div ref={ref} tabIndex={-1} className={cn('flex flex-col items-start gap-4 px-6 py-8 outline-none', className)}>
      <span className="grid size-10 place-items-center rounded-full bg-tint text-primary">
        <Check className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </span>
      {title ? (
        <div className="space-y-1">
          <p className="text-lg font-medium">{title}</p>
          <p className="text-soft-foreground">{text}</p>
        </div>
      ) : (
        <p className="text-soft-foreground">{text}</p>
      )}
      <Button asChild variant="outline">
        <a href={url} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
      </Button>
    </div>
  )
}
