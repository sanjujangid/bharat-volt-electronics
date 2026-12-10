import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories, productsIn } from '@/content/products'

/** The secondary range: one photo tile per Aerixa category */
export function AerixaStrip() {
  const cats = categories.filter(c => c.slug !== 'ro')
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {cats.map(c => {
        const list = productsIn(c.slug)
        return (
          <li key={c.slug}>
            <Link href={`/products?category=${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors duration-150 hover:border-input">
              <div className="relative aspect-square bg-white">
                <Image src={list[0].image} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-contain p-4 transition-transform duration-500 ease-brand group-hover:scale-[1.04]" />
              </div>
              <div className="flex items-end justify-between gap-2 p-4">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="font-mono text-xs text-muted-foreground tabular">{list.length} {list.length === 1 ? 'model' : 'models'}</p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-primary" strokeWidth={1.5} />
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
