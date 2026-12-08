'use client'

import { Button } from '@/components/ui/button'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <h1 className="text-[36px] tracking-[-0.02em]">Something went wrong</h1>
      <p className="max-w-md text-soft-foreground">Try again, or call the shop if it keeps happening.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
