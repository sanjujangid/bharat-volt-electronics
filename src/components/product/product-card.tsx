import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/content/products'
import { ProductStage } from '@/components/three/product-stage'
import { EnquireButton } from '@/components/enquiry/enquiry'

export function PriceOnEnquiry({ className }: { className?: string }) {
  return <p className={className ?? 'text-sm text-soft-foreground'}>Price on enquiry</p>
}

export function ProductMedia({ p, className, priority }: { p: Product; className?: string; priority?: boolean }) {
  if (p.image) {
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden bg-white ${className ?? ''}`}>
        <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-contain p-4" priority={priority} />
      </div>
    )
  }
  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[radial-gradient(110%_90%_at_50%_10%,var(--secondary),var(--card))] ${className ?? ''}`}>
      <ProductStage visual={p.visual} label={`3D model of ${p.name}`} className="absolute inset-0" />
    </div>
  )
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-colors duration-150 hover:border-input">
      {/* a 3D model turns on drag, so it is not wrapped in the link */}
      {p.image ? (
        <Link href={`/products/${p.slug}`} className="block" aria-label={p.name}>
          <ProductMedia p={p} />
        </Link>
      ) : (
        <ProductMedia p={p} />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="space-y-1">
          <p className="font-mono text-xs text-muted-foreground">{p.brand}</p>
          <Link href={`/products/${p.slug}`} className="tap inline-flex items-center gap-1 text-base font-medium hover:text-primary">
            {p.name}
            <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.5} />
          </Link>
          <p className="text-sm text-soft-foreground">{p.tagline}</p>
        </div>
        <ul className="font-mono text-xs text-muted-foreground">
          {p.specs.slice(0, 3).map(s => (
            <li key={s.label} className="flex justify-between gap-4 border-t py-1.5 first:border-t-0">
              <span>{s.label}</span>
              <span className="text-right text-foreground">{s.value}</span>
            </li>
          ))}
        </ul>
        <PriceOnEnquiry className="mt-auto pt-1 text-sm text-soft-foreground" />
        <EnquireButton product={p.name} variant="outline" className="w-full">Ask price on WhatsApp</EnquireButton>
      </div>
    </article>
  )
}
