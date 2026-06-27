'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import {
  Search, Grid3X3, List, Heart, Zap, Star, SlidersHorizontal,
  X, CheckCircle2, ArrowRight, Package, ShoppingBag
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore, useWishlistStore } from '@/lib/store'

import { CATEGORIES, AERIXA_PRODUCTS as PRODUCTS } from '@/lib/data'

const CATS = [
  { id: '', label: 'All Categories' },
  ...CATEGORIES.map(c => ({ id: c.slug, label: c.name }))
]

const SORTS = [
  { v:'featured',   l:'Featured' },
  { v:'price_asc',  l:'Price: Low to High' },
  { v:'price_desc', l:'Price: High to Low' },
  { v:'rating',     l:'Highest Rated' },
  { v:'discount',   l:'Biggest Discount' },
]

function Stars({ r }: { r: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} className={cn('h-3 w-3', s <= Math.round(r) ? 'fill-[var(--accent)] text-[var(--accent)]' : 'text-[var(--outline-variant)]')} />
      ))}
    </div>
  )
}

function ProductCard({ p, view }: { p: typeof PRODUCTS[0]; view: 'grid' | 'list' }) {
  const addItem = useCartStore(s => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const [added, setAdded] = useState(false)
  const wished = isInWishlist(p.id)

  const doCart = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    if (!p.inStock) return
    addItem({ id:p.id, name:p.name, slug:p.slug, price:p.price, image:'', category:p.catLabel })
    setAdded(true); setTimeout(() => setAdded(false), 2000)
  }
  const doWish = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    addItem({ id:p.id, name:p.name, slug:p.slug, price:p.price, image:'', category:p.catLabel })
  }

  if (view === 'list') {
    return (
      <article className="card-base group flex gap-0 overflow-hidden hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all duration-200">
        <div className="w-36 sm:w-44 shrink-0 bg-[var(--surface-container-low)] flex items-center justify-center relative" style={{ minHeight: '140px' }}>
          <span className="text-5xl opacity-[0.18] select-none">{p.emoji}</span>
          {p.discount >= 15 && <span className="absolute top-2 left-2 badge badge-sale">-{p.discount}%</span>}
          {!p.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-xs font-bold px-2 py-0.5 rounded-lg" style={{ fontFamily: 'Manrope, sans-serif' }}>Out of Stock</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 p-4 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="bv-label text-[var(--accent)]">{p.catLabel}</span>
            <button onClick={doWish} className={cn('p-1.5 rounded-lg transition-colors shrink-0', wished ? 'text-red-500' : 'text-[var(--fg-subtle)] hover:text-red-400')}>
              <Heart className={cn('h-4 w-4', wished && 'fill-current')} />
            </button>
          </div>
          <Link href={'/products/'+p.slug}>
            <h3 className="text-sm font-semibold text-[var(--fg)] hover:text-[var(--primary)] transition-colors line-clamp-1 mb-1" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600 }}>{p.name}</h3>
          </Link>
          <p className="text-xs text-[var(--fg-subtle)] mb-2 line-clamp-2 leading-relaxed">{p.desc}</p>
          <div className="flex items-center gap-1.5 mb-3">
            <Stars r={p.rating} />
            <span className="text-xs text-[var(--fg-subtle)]">{p.rating} ({p.reviews.toLocaleString('en-IN')})</span>
          </div>
          <div className="mt-auto flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-lg text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>₹{p.price.toLocaleString('en-IN')}</div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--fg-subtle)] line-through">₹{p.orig.toLocaleString('en-IN')}</span>
                <span className="text-xs font-semibold text-emerald-600">{p.discount}% off</span>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link href={'/enquiry?product='+encodeURIComponent(p.name)+'&price='+p.price+'&slug='+p.slug}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-semibold hover:bg-[#b8913f] transition-all"
                style={{ letterSpacing: '0.02em' }}>
                <Zap className="h-3.5 w-3.5" /> Get It
              </Link>
              <button onClick={doCart} disabled={!p.inStock}
                className={cn('flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all border',
                  !p.inStock ? 'opacity-40 cursor-not-allowed border-[var(--border)] text-[var(--fg-muted)]'
                  : added ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'border-[var(--border-2)] text-[var(--fg)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)]')}>
                {added ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
                {added ? 'Added' : 'Cart'}
              </button>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="card-product group flex flex-col">
      <div className="relative aspect-[4/3] bg-[var(--surface-container-low)] flex items-center justify-center overflow-hidden">
        <span className="text-6xl opacity-[0.18] select-none group-hover:scale-110 transition-transform duration-300">{p.emoji}</span>
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
          {p.badge ? <span className="badge badge-navy">{p.badge}</span> : <span />}
          <button onClick={doWish}
            className={cn('w-8 h-8 rounded-lg flex items-center justify-center shadow-sm border pointer-events-auto transition-all',
              wished ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white/90 border-[var(--border)] text-[var(--fg-muted)] hover:border-red-200 hover:text-red-400 opacity-0 group-hover:opacity-100')}>
            <Heart className={cn('h-3.5 w-3.5', wished && 'fill-current')} />
          </button>
        </div>
        {p.discount >= 15 && <span className="absolute bottom-3 left-3 badge badge-sale">-{p.discount}%</span>}
        {!p.inStock && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span className="bg-white text-xs font-bold px-3 py-1 rounded-lg">Out of Stock</span>
          </div>
        )}
        <Link href={'/products/'+p.slug}
          className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/95 text-xs font-semibold text-[var(--fg)] hover:text-[var(--primary)] border border-[var(--border)]">
          View Details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="bv-label text-[var(--accent)] mb-1.5">{p.catLabel}</p>
        <Link href={'/products/'+p.slug}>
          <h3 className="text-base font-semibold text-[var(--fg)] hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug mb-3"
            style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600 }}>{p.name}</h3>
        </Link>
        <div className="flex items-center gap-1.5 mb-3">
          <Stars r={p.rating} />
          <span className="text-[0.68rem] text-[var(--fg-subtle)]">{p.rating} ({p.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div className="mt-auto space-y-2.5">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-xl text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>₹{p.price.toLocaleString('en-IN')}</span>
            <span className="text-xs text-[var(--fg-subtle)] line-through">₹{p.orig.toLocaleString('en-IN')}</span>
            <span className="text-xs font-semibold text-emerald-600 ml-auto">{p.discount}% off</span>
          </div>
          <Link href={'/enquiry?product='+encodeURIComponent(p.name)+'&price='+p.price+'&slug='+p.slug}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-xs hover:bg-[#b8913f] transition-all"
            style={{ letterSpacing: '0.02em', boxShadow: '0 2px 12px rgba(197,160,89,0.28)' }}>
            <Zap className="h-3.5 w-3.5" /> Get This Product
          </Link>
          <button onClick={doCart} disabled={!p.inStock}
            className={cn('w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-semibold text-xs border transition-all',
              !p.inStock ? 'bg-[var(--surface-container)] text-[var(--fg-muted)] border-[var(--border)] cursor-not-allowed'
              : added ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-transparent text-[var(--fg)] border-[var(--border-2)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)]')}>
            {!p.inStock ? 'Out of Stock' : added ? <><CheckCircle2 className="h-3.5 w-3.5" /> Added to Cart!</> : <><ShoppingBag className="h-3.5 w-3.5" /> Add to Cart</>}
          </button>
        </div>
      </div>
    </article>
  )
}

function Sidebar({ cat, setCat, search, setSearch, priceMax, setPriceMax, inStockOnly, setStock, clearFilters, hasFilters }: any) {
  return (
    <div className="space-y-6">
      <div>
        <label className="bv-label text-[var(--fg-subtle)] block mb-2">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
          <input type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products…"
            className="w-full pl-9 pr-3 py-2.5 text-sm bv-input" style={{ borderRadius: '8px' }} />
        </div>
      </div>
      <div>
        <label className="bv-label text-[var(--fg-subtle)] block mb-2">Category</label>
        <div className="space-y-1">
          {CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={cn('w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                cat === c.id ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)] hover:text-[var(--fg)]')}>
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="flex justify-between mb-2">
          <label className="bv-label text-[var(--fg-subtle)]">Max Price</label>
          <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>₹{priceMax.toLocaleString('en-IN')}</span>
        </div>
        <input type="range" min={1000} max={200000} step={1000} value={priceMax}
          onChange={e => setPriceMax(Number(e.target.value))}
          className="w-full h-1.5 cursor-pointer" style={{ accentColor: 'var(--accent)' }} />
        <div className="flex justify-between text-[0.65rem] text-[var(--fg-subtle)] mt-1">
          <span>₹1,000</span><span>₹2,00,000</span>
        </div>
      </div>
      <button onClick={() => setStock((v: boolean) => !v)}
        className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-sm font-medium transition-all',
          inStockOnly ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-2)]')}>
        <div className={cn('w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all',
          inStockOnly ? 'bg-emerald-500 border-emerald-500' : 'border-[var(--border-2)]')}>
          {inStockOnly && <CheckCircle2 className="h-3 w-3 text-white" />}
        </div>
        In Stock Only
      </button>
      {hasFilters && (
        <button onClick={clearFilters}
          className="w-full py-2.5 rounded-lg border border-[var(--border-2)] text-sm font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all">
          Clear All Filters
        </button>
      )}
    </div>
  )
}

export default function ProductsPage() {
  const [cat, setCat]           = useState('')
  const [search, setSearch]     = useState('')
  const [sort, setSort]         = useState('featured')
  const [priceMax, setPriceMax] = useState(200000)
  const [inStockOnly, setStock] = useState(false)
  const [view, setView]         = useState<'grid'|'list'>('grid')
  const [mobileFilter, setMF]   = useState(false)

  const filtered = PRODUCTS
    .filter(p => !cat || p.cat === cat)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price <= priceMax)
    .filter(p => !inStockOnly || p.inStock)
    .sort((a,b) => {
      if (sort === 'price_asc')  return a.price - b.price
      if (sort === 'price_desc') return b.price - a.price
      if (sort === 'rating')     return b.rating - a.rating
      if (sort === 'discount')   return b.discount - a.discount
      return 0
    })

  const clearFilters = () => { setCat(''); setSearch(''); setPriceMax(200000); setStock(false) }
  const hasFilters   = !!(cat || search || priceMax < 200000 || inStockOnly)

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Page header */}
      <div className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
        <div className="container py-6">
          <nav className="text-xs text-[var(--fg-subtle)] mb-3 flex items-center gap-1.5">
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[var(--fg)] font-medium">
              {cat ? CATS.find(c => c.id === cat)?.label : 'All Products'}
            </span>
          </nav>
          <div className="flex items-start gap-4">
            <div className="accent-bar h-10 mt-1" />
            <div>
              <h1 className="bv-h2 text-[var(--fg)]">{cat ? CATS.find(c => c.id === cat)?.label : 'All Products'}</h1>
              <p className="text-sm text-[var(--fg-muted)] mt-0.5">{filtered.length} products found</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-6">
        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-4">
          <button onClick={() => setMF(v => !v)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] transition-all">
            <SlidersHorizontal className="h-4 w-4" /> Filters
            {hasFilters && <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-white text-[0.6rem] font-black flex items-center justify-center">!</span>}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileFilter && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="absolute inset-0 bg-black/50" onClick={() => setMF(false)} />
            <div className="relative w-72 bg-[var(--card-bg)] h-full p-5 overflow-y-auto shadow-2xl animate-fadeIn">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif' }}>Filters</h3>
                <button onClick={() => setMF(false)} className="p-1.5 rounded-lg hover:bg-[var(--surface-container)] text-[var(--fg-muted)]"><X className="h-4 w-4" /></button>
              </div>
              <Sidebar cat={cat} setCat={setCat} search={search} setSearch={setSearch}
                priceMax={priceMax} setPriceMax={setPriceMax} inStockOnly={inStockOnly}
                setStock={setStock} clearFilters={clearFilters} hasFilters={hasFilters} />
            </div>
          </div>
        )}

        <div className="flex gap-6">
          {/* Sidebar — desktop only, fixed width, no overflow */}
          <aside className="hidden lg:block w-60 xl:w-64 shrink-0 self-start sticky top-24">
            <div className="card-base p-5">
              <Sidebar cat={cat} setCat={setCat} search={search} setSearch={setSearch}
                priceMax={priceMax} setPriceMax={setPriceMax} inStockOnly={inStockOnly}
                setStock={setStock} clearFilters={clearFilters} hasFilters={hasFilters} />
            </div>
          </aside>

          {/* Main — flex-1 min-w-0 prevents sidebar overflow */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
              <div className="flex flex-wrap gap-2 flex-1">
                {cat && <span className="chip flex items-center gap-1">
                  {CATS.find(c=>c.id===cat)?.label}
                  <button onClick={()=>setCat('')} className="hover:text-red-500 ml-0.5"><X className="h-3 w-3"/></button>
                </span>}
                {priceMax < 200000 && <span className="chip flex items-center gap-1">
                  ≤ ₹{priceMax.toLocaleString('en-IN')}
                  <button onClick={()=>setPriceMax(200000)} className="hover:text-red-500 ml-0.5"><X className="h-3 w-3"/></button>
                </span>}
                {search && <span className="chip flex items-center gap-1">
                  "{search}"
                  <button onClick={()=>setSearch('')} className="hover:text-red-500 ml-0.5"><X className="h-3 w-3"/></button>
                </span>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select value={sort} onChange={e => setSort(e.target.value)}
                  className="text-xs bg-[var(--card-bg)] border border-[var(--border)] rounded-lg px-3 py-2 text-[var(--fg)] outline-none focus:border-[var(--primary)] transition-colors cursor-pointer">
                  {SORTS.map(s => <option key={s.v} value={s.v}>{s.l}</option>)}
                </select>
                <div className="flex border border-[var(--border)] rounded-lg overflow-hidden">
                  {(['grid','list'] as const).map(v => (
                    <button key={v} onClick={() => setView(v)}
                      className={cn('p-2 transition-colors', view===v ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]')}>
                      {v==='grid' ? <Grid3X3 className="h-4 w-4"/> : <List className="h-4 w-4"/>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="card-base p-16 text-center">
                <Package className="h-14 w-14 text-[var(--outline-variant)] mx-auto mb-4" />
                <h3 className="bv-h3 text-[var(--fg)] mb-2">No products found</h3>
                <p className="text-[var(--fg-muted)] text-sm mb-5">Try adjusting your filters.</p>
                <button onClick={clearFilters} className="text-sm font-semibold text-[var(--accent)] hover:underline">Clear all filters</button>
              </div>
            ) : (
              <div className={cn('gap-4', view==='grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'flex flex-col')}>
                {filtered.map(p => <ProductCard key={p.id} p={p} view={view} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
