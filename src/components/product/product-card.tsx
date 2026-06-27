'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Zap, Star, ShoppingBag, CheckCircle2, Eye, Shield, CreditCard, Package, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore, useWishlistStore } from '@/lib/store'

function Stars({ r }: { r: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} className={cn('h-3 w-3', s <= Math.round(r) ? 'fill-[var(--accent)] text-[var(--accent)]' : 'text-[var(--outline-variant)]')} />
      ))}
    </div>
  )
}

export function ProductCard({ p }: { p: any }) {
  const addItem = useCartStore(s => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const [added, setAdded] = useState(false)
  const wished = isInWishlist(p.id)

  const handleCart = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    addItem({ id:p.id, name:p.name, slug:p.slug, price:p.price, image:'', category:p.cat })
    setAdded(true); setTimeout(() => setAdded(false), 2200)
  }

  return (
    <article className="card-product group flex flex-col">
      {/* Image area */}
      <div className="relative aspect-square bg-[var(--surface-container-low)] flex items-center justify-center overflow-hidden">
        {p.image ? (
          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <img src="/api/placeholder/400/400" alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none">
          <span className="badge badge-navy">{p.badge}</span>
          <button
            onClick={e => { e.preventDefault(); addItem({ id:p.id, name:p.name, slug:p.slug, price:p.price, image:'', category:p.cat }) }}
            className={cn('w-8 h-8 rounded-lg flex items-center justify-center shadow-sm border pointer-events-auto transition-all',
              wished ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white/90 border-[var(--border)] text-[var(--fg-muted)] hover:border-red-200 hover:text-red-400 opacity-0 group-hover:opacity-100')}>
            <Heart className={cn('h-3.5 w-3.5', wished && 'fill-current')} />
          </button>
        </div>

        {/* Discount */}
        <span className="absolute bottom-3 left-3 badge badge-sale">-{p.discount}%</span>

        {/* Quick view */}
        <Link href={'/products/'+p.slug}
          className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/95 text-[var(--fg)] text-xs font-semibold hover:text-[var(--primary)] border border-[var(--border)]">
          <Eye className="h-3.5 w-3.5" /> View Details
        </Link>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="bv-label text-[var(--accent)] mb-2">{p.catLabel}</p>
        <Link href={'/products/'+p.slug}>
          <h3 className="text-base font-semibold text-[var(--fg)] leading-snug line-clamp-2 mb-3 hover:text-[var(--primary)] transition-colors"
            style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600 }}>{p.name}</h3>
        </Link>
        <div className="flex items-center gap-1.5 mb-3">
          <Stars r={p.rating} />
          <span className="text-[0.7rem] text-[var(--fg-subtle)]">{p.rating} ({p.reviews.toLocaleString('en-IN')})</span>
        </div>

        <div className="flex flex-col gap-1.5 mb-3 text-[0.7rem] font-medium text-[var(--fg-muted)]">
          <div className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-[var(--accent)]" /> {p.warranty || '1 Year Warranty'}</div>
          <div className="flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5 text-[var(--accent)]" /> EMI Available</div>
          <div className="flex items-center gap-1.5"><Package className="h-3.5 w-3.5 text-[var(--accent)]" /> {p.inStock !== false ? <span className="text-emerald-600 font-semibold">In Stock</span> : <span className="text-red-500 font-semibold">Out of Stock</span>}</div>
        </div>

        <div className="mt-auto space-y-2">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-bold text-xl text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>
              ₹{p.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[var(--fg-subtle)] line-through">₹{p.orig.toLocaleString('en-IN')}</span>
          </div>

          <div className="flex gap-2">
            <button onClick={handleCart}
              className={cn('flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold border transition-all',
                added ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--surface-container-low)] hover:border-[var(--primary)] hover:text-[var(--primary)]')}>
              {added ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
              {added ? 'Added' : 'Add to Cart'}
            </button>
            <Link href={'/checkout?buy='+p.id}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold btn-gold transition-all">
              <Zap className="h-3.5 w-3.5" /> Buy Now
            </Link>
          </div>
          
          <Link href={'https://wa.me/919876543210?text=I am interested in '+encodeURIComponent(p.name)} target="_blank"
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-all">
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </Link>
        </div>
      </div>
    </article>
  )
}
