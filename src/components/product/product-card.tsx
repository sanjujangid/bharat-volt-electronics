import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { offPct, type Product } from '@/content/products'
import { ProductVisual } from './product-visual'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { inr } from '@/lib/format'


export function Price({ p, size = 'md' }: { p: Product; size?: 'md' | 'lg' }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={size === 'lg' ? 'font-mono text-[28px] font-medium tabular' : 'font-mono text-lg font-medium tabular'}>
        {inr(p.price)}
      </span>
      <span className="font-mono text-sm text-muted-foreground line-through tabular">{inr(p.mrp)}</span>
      <span className="text-sm text-soft-foreground">{offPct(p)}% below MRP</span>
    </div>
  )
}

export function ProductMedia({ p, className, priority }: { p: Product; className?: string; priority?: boolean }) {
  if (p.image) {
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden bg-secondary ${className ?? ''}`}>
        <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" priority={priority} />
      </div>
    )
  }
  return <ProductVisual visual={p.visual} label={`Drawing of ${p.name}`} className={className} />
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-colors duration-150 hover:border-input">
      <Link href={`/products/${p.slug}`} className="block" aria-label={p.name}>
        <ProductMedia p={p} />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="space-y-1">
          <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-1 text-base font-medium hover:text-primary">
            {p.name}
            <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.5} />
          </Link>
          <p className="text-sm text-soft-foreground">{p.summary}</p>
        </div>
        <ul className="font-mono text-xs text-muted-foreground">
          {p.specs.filter(s => s.label !== 'Warranty').slice(0, 3).map(s => (
            <li key={s.label} className="flex justify-between border-t py-1.5 first:border-t-0">
              <span>{s.label}</span>
              <span className="text-foreground">{s.value}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <Price p={p} />
        </div>
        <EnquireButton product={p.name} variant="outline" className="w-full" />
      </div>
    </article>
  )
}
