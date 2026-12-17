'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'

/** A page that failed to render. retry() fetches and renders it again; the visitor can also call or go home. */
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <h1 className="text-[36px] tracking-[-0.02em]">Something went wrong</h1>
      <p className="max-w-md text-soft-foreground">
        Try again, or call the shop on <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-primary underline underline-offset-2">{site.phone}</a> if it keeps happening.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <Button asChild variant="outline"><Link href="/">Home</Link></Button>
      </div>
    </div>
  )
}
