'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, Check, Minus, ArrowRight, Plus, BarChart3, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { WhatsAppCTA } from '@/components/whatsapp/widget'

const PRODUCTS = [
  { id:'1', name:'KENT Supreme Alkaline RO', slug:'kent-supreme-alkaline-ro', price:18999, orig:24999, brand:'KENT', badge:'Best Seller', emoji:'💧', cat:'Water Purifier', rating:4.8, reviews:2341,
    specs:{ 'Purification':'RO+UV+UF+Alkaline','Storage':'8 Litres','Flow Rate':'20 L/hr','Max TDS':'2000 ppm','Power':'60W','Warranty':'1 Year','NSF Certified':true,'Digital Display':true,'Filter Alert':true,'Auto-Flush':true } },
  { id:'4', name:'ILIV Smart RO+UV+Copper', slug:'iliv-smart-ro-copper', price:12999, orig:16999, brand:'ILIV', badge:'Health Choice', emoji:'💧', cat:'Water Purifier', rating:4.6, reviews:987,
    specs:{ 'Purification':'RO+UV+Copper','Storage':'7 Litres','Flow Rate':'15 L/hr','Max TDS':'1500 ppm','Power':'45W','Warranty':'1 Year','NSF Certified':false,'Digital Display':false,'Filter Alert':true,'Auto-Flush':false } },
  { id:'9', name:'KENT Pearl RO Purifier', slug:'kent-pearl-ro', price:8999, orig:11999, brand:'KENT', badge:'Value Pick', emoji:'💧', cat:'Water Purifier', rating:4.2, reviews:1890,
    specs:{ 'Purification':'RO+UV+UF','Storage':'6 Litres','Flow Rate':'20 L/hr','Max TDS':'2000 ppm','Power':'60W','Warranty':'1 Year','NSF Certified':false,'Digital Display':false,'Filter Alert':false,'Auto-Flush':true } },
]

function Stars({ r }: { r: number }) {
  return (
    <div className="flex gap-0.5 justify-center">
      {[1,2,3,4,5].map(s => (
        <svg key={s} viewBox="0 0 24 24" className={cn('h-3.5 w-3.5', s <= Math.round(r) ? 'fill-[var(--accent)] text-[var(--accent)]' : 'fill-none text-[var(--outline-variant)]')}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ))}
    </div>
  )
}

function SpecVal({ val }: { val: boolean | string | number }) {
  if (typeof val === 'boolean') return val
    ? <Check className="h-5 w-5 text-emerald-500 mx-auto" />
    : <Minus className="h-5 w-5 text-[var(--outline-variant)] mx-auto" />
  return <span className="text-sm font-medium text-[var(--fg)]">{val}</span>
}

export default function ComparePage() {
  const [selected, setSelected] = useState([PRODUCTS[0], PRODUCTS[1]])
  const [picking, setPicking] = useState(false)

  const toggle = (p: typeof PRODUCTS[0]) => {
    if (selected.find(s => s.id === p.id)) {
      if (selected.length > 2) setSelected(s => s.filter(x => x.id !== p.id))
    } else {
      if (selected.length < 3) setSelected(s => [...s, p])
    }
    setPicking(false)
  }

  const specKeys = Array.from(new Set(selected.flatMap(p => Object.keys(p.specs))))
  const cols = selected.length

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Header */}
      <div className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
        <div className="container py-12">
          <div className="flex items-center gap-3 mb-1">
            <BarChart3 className="h-5 w-5 text-[var(--accent)]" />
            <h1 className="bv-h2 text-[var(--fg)]">Compare Products</h1>
          </div>
          <p className="text-sm text-[var(--fg-muted)]">Side-by-side comparison to help you choose</p>
        </div>
      </div>

      <div className="container py-12">
        {/* Product picker */}
        {picking && (
          <div className="card-base p-5 mb-6 animate-fadeIn">
            <p className="font-semibold text-sm text-[var(--fg)] mb-3" style={{fontFamily:'Manrope,sans-serif'}}>Select a product:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRODUCTS.map(p => {
                const isSelected = !!selected.find(s => s.id === p.id)
                return (
                  <button key={p.id} onClick={() => toggle(p)} disabled={isSelected && selected.length <= 2}
                    className={cn('flex items-center gap-3 p-3 rounded-xl border text-left transition-all',
                      isSelected ? 'border-[var(--accent)] bg-[rgba(197,160,89,0.08)] opacity-60 cursor-not-allowed'
                      : 'border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--surface-container-low)]')}>
                    <span className="text-2xl">{p.emoji}</span>
                    <div><p className="text-sm font-semibold text-[var(--fg)]">{p.name}</p>
                    <p className="text-xs text-[var(--fg-muted)]">&#x20B9;{p.price.toLocaleString('en-IN')}</p></div>
                  </button>
                )
              })}
            </div>
            <button onClick={() => setPicking(false)} className="mt-3 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">Cancel</button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="min-w-[560px]">
            {/* Product headers */}
            <div className={cn('grid gap-4 mb-6', cols === 3 ? 'grid-cols-4' : 'grid-cols-3')}>
              {/* Add slot */}
              <div className="flex items-end pb-2">
                {selected.length < 3 && !picking && (
                  <button onClick={() => setPicking(true)}
                    className="flex flex-col items-center justify-center gap-2 w-full p-5 rounded-2xl border-2 border-dashed border-[var(--border)] hover:border-[var(--accent)] text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-all">
                    <Plus className="h-6 w-6" />
                    <span className="text-xs font-semibold">Add product</span>
                  </button>
                )}
              </div>

              {selected.map(p => (
                <div key={p.id} className="card-base p-4 relative">
                  <button onClick={() => selected.length > 2 && setSelected(s => s.filter(x => x.id !== p.id))}
                    className={cn('absolute top-3 right-3 p-1 rounded-lg transition-colors',
                      selected.length > 2 ? 'hover:bg-red-50 text-[var(--fg-subtle)] hover:text-red-500 cursor-pointer' : 'text-[var(--border)] cursor-not-allowed')}>
                    <X className="h-4 w-4" />
                  </button>
                  <div className="text-3xl mb-3">{p.emoji}</div>
                  <span className="badge badge-navy mb-2 inline-block">{p.badge}</span>
                  <h3 className="font-semibold text-sm text-[var(--fg)] leading-snug mb-2"
                    style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{p.name}</h3>
                  <Stars r={p.rating} />
                  <p className="text-[0.7rem] text-[var(--fg-subtle)] mt-0.5 text-center mb-3">
                    {p.rating} ({p.reviews.toLocaleString('en-IN')} reviews)
                  </p>
                  <p className="font-bold text-xl text-center text-[var(--fg)] mb-0.5"
                    style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>
                    &#x20B9;{p.price.toLocaleString('en-IN')}
                  </p>
                  {p.orig > p.price && (
                    <p className="text-xs text-[var(--fg-subtle)] line-through text-center mb-3">
                      &#x20B9;{p.orig.toLocaleString('en-IN')}
                    </p>
                  )}
                  <Link href={'/enquiry?product='+encodeURIComponent(p.name)+'&price='+p.price+'&slug='+p.slug}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[var(--accent)] text-white font-semibold text-xs hover:bg-[#b8913f] transition-all mb-2"
                    style={{letterSpacing:'0.02em'}}>
                    <Zap className="h-3.5 w-3.5" /> Get This
                  </Link>
                  <WhatsAppCTA
                    text={'Hi! I am comparing water purifiers and I am interested in the '+p.name+' at Rs '+p.price.toLocaleString('en-IN')+'. Can you help me decide?'}
                    label="Ask on WhatsApp"
                    className="w-full text-xs py-2 rounded-lg"
                  />
                </div>
              ))}
            </div>

            {/* Spec rows */}
            <div className="card-base overflow-hidden">
              <div className="px-5 py-3 bg-[var(--surface-container-low)] border-b border-[var(--border)]">
                <span className="bv-label text-[var(--fg-subtle)]">Specifications</span>
              </div>
              {specKeys.map((key, i) => (
                <div key={key} className={cn('grid gap-4 px-5 py-3 border-b border-[var(--border)] last:border-0 items-center',
                  cols === 3 ? 'grid-cols-4' : 'grid-cols-3',
                  i % 2 === 0 ? 'bg-[var(--card-bg)]' : 'bg-[var(--surface-container-low)]')}>
                  <div className="text-sm font-medium text-[var(--fg-muted)]">{key}</div>
                  {selected.map(p => (
                    <div key={p.id} className="text-center">
                      {(p.specs as any)[key] !== undefined
                        ? <SpecVal val={(p.specs as any)[key]} />
                        : <Minus className="h-4 w-4 text-[var(--outline-variant)] mx-auto" />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
