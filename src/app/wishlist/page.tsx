'use client'

import Link from 'next/link'
import { Heart, Zap, ShoppingBag, Trash2, ArrowLeft, Package } from 'lucide-react'
import { useWishlistStore, useCartStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { useState } from 'react'

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const addItem = useCartStore(s => s.addItem)
  const [added, setAdded] = useState<Set<number>>(new Set())

  const handleCart = (item: typeof items[0]) => {
    addItem({ id:item.id, name:item.name, slug:item.slug, price:item.price, image:item.image, category:item.category })
    setAdded(prev => new Set([...prev, item.id]))
    setTimeout(() => setAdded(prev => { const n=new Set(prev); n.delete(item.id); return n }), 2200)
  }

  const catEmoji = (cat: string) =>
    cat==='Water Purifiers'?'💧':cat==='Kitchen Chimneys'?'🪭':cat==='LED Lighting'?'💡':'⚡'

  if (items.length === 0) return (
    <div className="min-h-[70vh] bg-[var(--bg)] flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 rounded-2xl bg-[var(--surface-container)] flex items-center justify-center mx-auto mb-5">
          <Heart className="h-10 w-10 text-[var(--outline-variant)]" />
        </div>
        <h1 className="bv-h2 text-[var(--fg)] mb-2">Wishlist is Empty</h1>
        <p className="text-[var(--fg-muted)] text-sm mb-6">Save products you love and come back to them anytime.</p>
        <Link href="/products" className="btn-primary rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2">
          <Package className="h-4 w-4" /> Browse Products
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)] py-8">
      <div className="container max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products" className="btn-ghost p-2 rounded-lg"><ArrowLeft className="h-5 w-5" /></Link>
          <div>
            <h1 className="bv-h2 text-[var(--fg)]">My Wishlist</h1>
            <p className="text-sm text-[var(--fg-muted)] mt-0.5">{items.length} saved item{items.length!==1?'s':''}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(item => (
            <div key={item.id} className="card-product group flex flex-col">
              <div className="aspect-square bg-[var(--surface-container-low)] flex items-center justify-center text-6xl relative overflow-hidden">
                <span className="opacity-[0.18] select-none group-hover:scale-110 transition-transform duration-300">
                  {catEmoji(item.category || '')}
                </span>
                <button onClick={() => removeItem(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[var(--card-bg)]/90 border border-[var(--border)] flex items-center justify-center text-[var(--fg-muted)] hover:border-red-200 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="bv-label text-[var(--accent)] mb-1">{item.category}</p>
                <Link href={'/products/'+item.slug}>
                  <h3 className="font-semibold text-sm text-[var(--fg)] hover:text-[var(--primary)] transition-colors line-clamp-2 mb-3"
                    style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{item.name}</h3>
                </Link>
                <p className="font-bold text-xl text-[var(--fg)] mt-auto mb-3"
                  style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>
                  &#x20B9;{item.price.toLocaleString('en-IN')}
                </p>
                <div className="space-y-2">
                  <Link href={'/enquiry?product='+encodeURIComponent(item.name)+'&price='+item.price+'&slug='+item.slug}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-xs hover:bg-[var(--accent-hover)] transition-all"
                    style={{letterSpacing:'0.02em',boxShadow:'var(--shadow-accent)'}}>
                    <Zap className="h-3.5 w-3.5" /> Get This Product
                  </Link>
                  <button onClick={() => handleCart(item)}
                    className={cn('w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-semibold text-xs border transition-all',
                      added.has(item.id)?'bg-emerald-600 text-white border-emerald-600':'border-[var(--border-2)] text-[var(--fg)] hover:bg-[var(--primary)] hover:text-[var(--primary-fg)] hover:border-[var(--primary)]')}>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    {added.has(item.id)?'Added to Cart!':'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
