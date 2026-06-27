'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft, Tag, Truck, Shield, Zap, Package, CheckCircle2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const COUPONS: Record<string, { pct: number; label: string }> = {
  BV10:    { pct: 10, label: '10% off' },
  FIRST15: { pct: 15, label: '15% off' },
  // SOLAR20: { pct: 20, label: '20% off' },
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total, count } = useCartStore()
  const [coupon, setCoupon]   = useState('')
  const [applied, setApplied] = useState<string | null>(null)
  const [err, setErr]         = useState('')

  const subtotal    = total()
  const shipping    = subtotal >= 999 ? 0 : 49
  const discountPct = applied ? (COUPONS[applied]?.pct ?? 0) : 0
  const discountAmt = Math.round(subtotal * discountPct / 100)
  const grandTotal  = subtotal + shipping - discountAmt

  const applyCoupon = () => {
    const c = coupon.trim().toUpperCase()
    if (COUPONS[c]) { setApplied(c); setErr('') }
    else setErr('Invalid code. Try: BV10, FIRST15')
  }

  const catEmoji = (cat: string) =>
    cat === 'Water Purifiers' ? '💧' : cat === 'Kitchen Chimneys' ? '🪭' : cat === 'LED Lighting' ? '💡' : '⚡'

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[var(--bg)] flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 rounded-2xl bg-[var(--surface-container)] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10 text-[var(--outline-variant)]" />
          </div>
          <h1 className="bv-h2 text-[var(--fg)] mb-2">Your cart is empty</h1>
          <p className="text-[var(--fg-muted)] text-sm mb-7 leading-relaxed">
            Add products to your cart or enquire directly — no account needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/products" className="btn-primary rounded-lg px-6 py-3 text-sm">
              <Package className="h-4 w-4" /> Browse Products
            </Link>
            <Link href="/enquiry" className="btn-outline rounded-lg px-6 py-3 text-sm">
              <Zap className="h-4 w-4" /> Quick Enquiry
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] py-8">
      <div className="container">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products" className="btn-ghost p-2 rounded-lg"><ArrowLeft className="h-5 w-5" /></Link>
          <div>
            <h1 className="bv-h2 text-[var(--fg)]">Shopping Cart</h1>
            <p className="text-sm text-[var(--fg-muted)] mt-0.5">{count()} item{count() !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={clearCart} className="ml-auto text-xs font-semibold text-[var(--fg-subtle)] hover:text-[var(--danger)] transition-colors">Clear all</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <div key={item.id} className="card-base p-5 flex gap-5">
                <div className="w-24 h-24 rounded-xl bg-[var(--surface-container-low)] flex items-center justify-center text-3xl shrink-0 select-none">
                  {catEmoji(item.category || '')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="bv-label text-[var(--accent)] mb-0.5">{item.category}</p>
                  <Link href={'/products/'+item.slug}>
                    <h3 className="font-semibold text-sm text-[var(--fg)] hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600 }}>{item.name}</h3>
                  </Link>
                  <p className="font-bold text-xl mt-2 text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="flex flex-col items-end gap-3 shrink-0">
                  <button onClick={() => removeItem(item.id)} className="text-[var(--fg-subtle)] hover:text-[var(--danger)] transition-colors p-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1 border border-[var(--border)] rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[var(--surface-container-low)] text-[var(--fg)] transition-colors">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-[var(--fg)]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[var(--surface-container-low)] text-[var(--fg)] transition-colors">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--fg-subtle)]">
                    Total: <span className="font-bold text-[var(--fg)]">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </p>
                </div>
              </div>
            ))}
            {/* Trust strip */}
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[{ icon: Truck, text: 'Free delivery ₹999+' }, { icon: Shield, text: 'Genuine products' }, { icon: Package, text: 'Free installation' }].map(t => (
                <div key={t.text} className="card-base p-3 flex items-center gap-2">
                  <t.icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} strokeWidth={1.75} />
                  <span className="text-xs text-[var(--fg-muted)]">{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="self-start sticky top-24">
            <div className="card-base p-5">
              <h2 className="font-semibold text-base text-[var(--fg)] mb-4" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700 }}>Order Summary</h2>

              {/* Coupon */}
              <div className="mb-4">
                <label className="bv-label text-[var(--fg-muted)] block mb-1.5">Coupon Code</label>
                {applied ? (
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="text-xs font-bold text-emerald-700 flex-1">{applied} — {COUPONS[applied].label}</span>
                    <button onClick={() => { setApplied(null); setCoupon('') }} className="text-[0.6rem] text-emerald-600 hover:text-red-500 font-bold">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--fg-subtle)]" />
                      <input type="text" value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} onKeyDown={e => e.key === 'Enter' && applyCoupon()} placeholder="Enter code" maxLength={10}
                        className="w-full pl-8 pr-3 py-2.5 text-sm bv-input font-mono" style={{ borderRadius: '8px' }} />
                    </div>
                    <button onClick={applyCoupon} className="px-4 py-2.5 rounded-lg bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[#0d1c32] transition-all shrink-0">Apply</button>
                  </div>
                )}
                {err && <p className="text-xs text-[var(--danger)] mt-1.5">{err}</p>}
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 text-sm py-4 border-t border-[var(--border)]">
                <div className="flex justify-between text-[var(--fg-muted)]">
                  <span>Subtotal ({count()} items)</span>
                  <span className="font-semibold text-[var(--fg)]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[var(--fg-muted)]">
                  <span>Shipping</span>
                  <span className={cn('font-semibold', shipping === 0 ? 'text-emerald-600' : 'text-[var(--fg)]')}>{shipping === 0 ? 'FREE' : '₹'+shipping}</span>
                </div>
                {discountAmt > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount ({applied})</span>
                    <span className="font-semibold">−₹{discountAmt.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center py-3 border-t border-[var(--border)] mb-4">
                <span className="font-bold text-base text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif' }}>Total</span>
                <span className="font-bold text-2xl text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="space-y-2.5">
                <Link href="/checkout" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[#0d1c32] transition-all"
                  style={{ letterSpacing: '0.02em', boxShadow: '0 4px 16px rgba(10,25,47,0.28)' }}>
                  Proceed to Checkout <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={'/enquiry?product=Cart+Items+('+count()+')&price='+grandTotal}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-sm hover:bg-[#b8913f] transition-all"
                  style={{ letterSpacing: '0.02em', boxShadow: '0 2px 12px rgba(197,160,89,0.28)' }}>
                  <Zap className="h-4 w-4" /> Get via WhatsApp
                </Link>
              </div>
              <p className="text-center text-xs text-[var(--fg-subtle)] mt-3">💬 We call to confirm · COD available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
