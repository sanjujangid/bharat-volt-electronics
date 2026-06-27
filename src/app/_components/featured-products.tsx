'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

import { AERIXA_PRODUCTS, CATEGORIES } from '@/lib/data'
import { ProductCard } from '@/components/product/product-card'

const TABS = ['All', ...CATEGORIES.map(c => c.name)]
const PRODUCTS = AERIXA_PRODUCTS.slice(0, 8) // Show top 8 products

export default function FeaturedProducts() {
  const [tab, setTab] = useState('All')
  const visible = tab === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.catLabel === tab)

  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="flex items-start gap-4">
            <div className="accent-bar h-14 mt-1" />
            <div>
              <p className="bv-label text-[var(--accent)] mb-2">CURATED FOR YOU</p>
              <h2 className="bv-h2 text-[var(--fg)]">Featured Products</h2>
              <p className="text-[var(--fg-muted)] mt-1 text-sm">Premium quality · Genuine products · Expert support</p>
            </div>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-deep)] transition-colors group">
            View all <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tab chips — grey bg + navy text per spec */}
        <div className="flex gap-2 overflow-x-auto hide-scroll mb-8 pb-1">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={cn('shrink-0 px-4 py-2 rounded-lg text-sm font-semibold border transition-all',
                tab === t
                  ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                  : 'bg-[var(--surface-container)] text-[var(--fg-muted)] border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)]')}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visible.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}
