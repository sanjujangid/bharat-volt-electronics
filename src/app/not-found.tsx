import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { EnquireButton } from '@/components/features/enquiry/enquiry'

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-[36px] tracking-[-0.02em]">This page does not exist</h1>
      <p className="max-w-md text-soft-foreground">The link may be old. Browse the products or ask us directly.</p>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline"><Link href="/products">See products</Link></Button>
        <EnquireButton />
      </div>
    </div>
  )
}
