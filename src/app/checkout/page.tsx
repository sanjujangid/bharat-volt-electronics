'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronLeft, CheckCircle, CreditCard, Smartphone,
  Banknote, Truck, Shield, Zap, Package, Phone,
  MapPin, User, MessageCircle, CheckCircle2
} from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? '919800000000'

const PAYMENT = [
  { id:'upi',      label:'UPI / GPay / PhonePe', sub:'Instant payment, no charges', icon:Smartphone },
  { id:'card',     label:'Debit / Credit Card',  sub:'Visa, Mastercard, RuPay',     icon:CreditCard },
  { id:'netbank',  label:'Net Banking',           sub:'All major Indian banks',      icon:Banknote },
  { id:'cod',      label:'Cash on Delivery',      sub:'Pay when it arrives',         icon:Truck },
  { id:'whatsapp', label:'Pay via WhatsApp',      sub:'We send you a payment link',  icon:MessageCircle },
]

function Field({ label, required, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; required?: boolean; error?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-[var(--fg)]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        {...props}
        className={cn(
          'w-full px-4 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all',
          error ? 'border-red-400 focus:border-red-500' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
        )}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

type Step = 1 | 2 | 3

export default function CheckoutPage() {
  const router  = useRouter()
  const { items, total: cartTotal, count, clearCart } = useCartStore()
  const [step, setStep]       = useState<Step>(1)
  const [payment, setPayment] = useState('upi')
  const [placing, setPlacing] = useState(false)
  const [errors, setErrors]   = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    address: '', landmark: '', city: '', state: '', pincode: '',
    notes: '',
  })

  const subtotal   = cartTotal()
  const shipping   = subtotal >= 999 ? 0 : 49
  const orderTotal = subtotal + shipping
  const itemCount  = count()

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())    e.name    = 'Full name required'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter valid 10-digit mobile number'
    if (!form.address.trim()) e.address = 'Address required'
    if (!form.city.trim())    e.city    = 'City required'
    if (!form.state.trim())   e.state   = 'State required'
    if (!/^[1-9]\d{5}$/.test(form.pincode)) e.pincode = 'Enter valid 6-digit PIN code'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleContinue = () => {
    if (validate()) setStep(2)
  }

  const handlePlaceOrder = async () => {
    setPlacing(true)
    await new Promise(r => setTimeout(r, 800))

    if (payment === 'whatsapp') {
      // Send to WhatsApp directly
      const itemsList = items.map(i => `• ${i.name} ×${i.quantity} — ₹${(i.price*i.quantity).toLocaleString('en-IN')}`).join('\n')
      const waMsg = [
        `🛒 *New Order — Bharat Volt*`,
        ``,
        `*Items:*`,
        itemsList,
        ``,
        `*Order Total: ₹${orderTotal.toLocaleString('en-IN')}*`,
        `${shipping === 0 ? '✅ Free Shipping' : `Shipping: ₹${shipping}`}`,
        ``,
        `*Delivery To:*`,
        `${form.name} · ${form.phone}`,
        `${form.address}${form.landmark ? ', ' + form.landmark : ''}`,
        `${form.city}, ${form.state} — ${form.pincode}`,
        form.email ? `Email: ${form.email}` : '',
        form.notes ? `Notes: ${form.notes}` : '',
        ``,
        `*Payment:* ${PAYMENT.find(p=>p.id===payment)?.label}`,
        ``,
        `Please confirm and process this order. Thank you!`,
      ].filter(Boolean).join('\n')

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`
      clearCart()
      window.open(url, '_blank')
      router.push('/ordered')
    } else {
      clearCart()
      router.push('/ordered')
    }
    setPlacing(false)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[var(--bg)] flex items-center justify-center px-4">
        <div className="text-center">
          <Package className="h-12 w-12 text-[var(--border-2)] mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-2">Your cart is empty</h2>
          <Link href="/products" className="btn-primary rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2 mt-4">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Top bar */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/cart" className="flex items-center gap-1.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
            <ChevronLeft className="h-4 w-4" /> Cart
          </Link>
          <div className="font-display font-bold text-lg text-[var(--fg)]">Checkout</div>
          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
            <Shield className="h-4 w-4 text-emerald-500" /> No account needed
          </div>
        </div>
      </div>

      {/* Step indicator */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="flex">
            {[{n:1 as Step,l:'Delivery'},{n:2 as Step,l:'Payment'},{n:3 as Step,l:'Confirm'}].map((s, i) => (
              <div key={s.n} className="flex items-center flex-1 last:flex-none">
                <button onClick={() => step > s.n && setStep(s.n)} className="flex items-center gap-2 py-4">
                  <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                    step > s.n  ? 'bg-emerald-500 text-white'
                    : step === s.n ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--surface-container-low)] text-[var(--fg-muted)]')}>
                    {step > s.n ? <CheckCircle className="h-4 w-4" /> : s.n}
                  </div>
                  <span className={cn('text-sm font-medium hidden sm:block', step >= s.n ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]')}>{s.l}</span>
                </button>
                {i < 2 && <div className={cn('flex-1 h-px mx-3', step > s.n ? 'bg-emerald-400' : 'bg-[var(--border)]')} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* No-account banner */}
      <div className="bg-emerald-50 border-b border-emerald-100">
        <div className="container py-2.5 flex items-center justify-center gap-2 text-xs text-emerald-700 font-medium">
          <CheckCircle2 className="h-4 w-4" />
          No account creation needed · Just your delivery details · We'll call to confirm
        </div>
      </div>

      <div className="container py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">

            {/* Step 1: Delivery details */}
            {step === 1 && (
              <div className="card-base p-8 animate-fadeIn">
                <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-5 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[var(--accent)]" /> Delivery Address
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" required placeholder="Rahul Sharma"
                    value={form.name} onChange={e => set('name', e.target.value)} error={errors.name} />

                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[var(--fg)]">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                      <div className="flex items-center gap-1.5 px-3 bg-[var(--surface-container-low)] border border-r-0 border-[var(--input-border)] rounded-l-xl text-sm text-[var(--fg-muted)]">
                        🇮🇳 +91
                      </div>
                      <input type="tel" placeholder="98765 43210"
                        value={form.phone} onChange={e => set('phone', e.target.value.replace(/\D/g,'').slice(0,10))}
                        className={cn('flex-1 px-3 py-3 rounded-r-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none font-mono tracking-wide transition-all',
                          errors.phone ? 'border-red-400' : 'border-[var(--input-border)] focus:border-[var(--accent)]')} />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                  </div>

                  <Field label="Email (optional)" type="email" placeholder="rahul@example.com" className="sm:col-span-2"
                    value={form.email} onChange={e => set('email', e.target.value)} />

                  <Field label="Address" required placeholder="House no., Street, Colony" className="sm:col-span-2"
                    value={form.address} onChange={e => set('address', e.target.value)} error={errors.address} />

                  <Field label="Landmark (optional)" placeholder="Near XYZ mall / opposite ABC school"
                    value={form.landmark} onChange={e => set('landmark', e.target.value)} />

                  <Field label="City" required placeholder="Jaipur"
                    value={form.city} onChange={e => set('city', e.target.value)} error={errors.city} />

                  <Field label="State" required placeholder="Rajasthan"
                    value={form.state} onChange={e => set('state', e.target.value)} error={errors.state} />

                  <Field label="PIN Code" required placeholder="302001" maxLength={6}
                    value={form.pincode} onChange={e => set('pincode', e.target.value.replace(/\D/g,'').slice(0,6))}
                    error={errors.pincode} />

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-sm font-medium text-[var(--fg-muted)]">Special instructions (optional)</label>
                    <textarea value={form.notes} onChange={e => set('notes', e.target.value)}
                      placeholder="e.g. Install on 2nd floor · Call 30 min before delivery · Leave at gate"
                      rows={2} className="w-full px-4 py-3 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--accent)] transition-all resize-none" />
                  </div>
                </div>

                <button onClick={handleContinue}
                  className="mt-6 w-full py-4 rounded-xl bg-[var(--primary)] text-white font-bold text-sm shadow-[var(--shadow-navy)] hover:bg-[#0d1c32] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="card-base p-8 animate-fadeIn">
                <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-5 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[var(--accent)]" /> Payment Method
                </h2>

                <div className="space-y-2.5">
                  {PAYMENT.map(m => (
                    <button key={m.id} onClick={() => setPayment(m.id)}
                      className={cn('w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                        payment === m.id ? 'border-[var(--accent)] bg-[rgba(197,160,89,0.06)]' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                        payment === m.id ? 'bg-[var(--accent)]/15' : 'bg-[var(--surface-container-low)]')}>
                        <m.icon className={cn('h-5 w-5', payment === m.id ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]')} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-[var(--fg)]">{m.label}</div>
                        <div className="text-xs text-[var(--fg-muted)]">{m.sub}</div>
                      </div>
                      <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0',
                        payment === m.id ? 'border-[var(--accent)]' : 'border-[var(--border-2)]')}>
                        {payment === m.id && <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />}
                      </div>
                    </button>
                  ))}
                </div>

                {payment === 'whatsapp' && (
                  <div className="mt-4 p-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-sm text-[var(--fg)]">
                    <div className="font-semibold text-[#25D366] mb-1">How this works:</div>
                    <p className="text-[var(--fg-muted)] text-xs leading-relaxed">
                      Your order details open in WhatsApp. Send the message → our team confirms stock & delivery → we send you a secure Razorpay payment link via WhatsApp. Pay when you're ready.
                    </p>
                  </div>
                )}

                {payment === 'upi' && (
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-[var(--fg)] mb-1.5">UPI ID</label>
                    <input type="text" placeholder="yourname@upi"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--accent)] transition-all" />
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="px-5 py-3 rounded-xl border border-[var(--border-2)] text-sm font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] transition-all">
                    ← Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex-1 py-3.5 rounded-xl bg-[var(--primary)] text-white font-bold shadow-[var(--shadow-navy)] hover:bg-[#0d1c32] hover:-translate-y-0.5 transition-all text-sm">
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="card-base p-8 animate-fadeIn">
                <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-5 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-[var(--accent)]" /> Confirm Order
                </h2>

                {/* Delivery summary */}
                <div className="bg-[var(--surface-container-low)] rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-[var(--accent)]" />
                    <span className="text-sm font-semibold text-[var(--fg)]">Delivering to</span>
                  </div>
                  <p className="text-sm text-[var(--fg)] font-semibold">{form.name} · {form.phone}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{form.address}{form.landmark ? ', ' + form.landmark : ''}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{form.city}, {form.state} — {form.pincode}</p>
                  {form.notes && <p className="text-xs text-[var(--fg-subtle)] mt-1.5 italic">"{form.notes}"</p>}
                </div>

                {/* Items */}
                <div className="space-y-2.5 mb-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-3 py-2 border-b border-[var(--border)] last:border-0">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--fg)] truncate">{item.name}</p>
                        <p className="text-xs text-[var(--fg-muted)]">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-bold text-[var(--fg)] shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                {/* Payment + estimate */}
                <div className="bg-[var(--surface-container-low)] rounded-xl p-4 mb-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-[var(--fg-subtle)] text-xs mb-0.5">Payment</p>
                    <p className="font-semibold text-[var(--fg)]">{PAYMENT.find(p=>p.id===payment)?.label}</p>
                  </div>
                  <div>
                    <p className="text-[var(--fg-subtle)] text-xs mb-0.5">Est. Delivery</p>
                    <p className="font-semibold text-[var(--fg)]">3–5 Business Days</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="px-5 py-3 rounded-xl border border-[var(--border-2)] text-sm font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)] transition-all">
                    ← Back
                  </button>
                  <button onClick={handlePlaceOrder} disabled={placing}
                    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-bold text-sm shadow-[var(--shadow-gold)] hover:bg-[#b8913f] disabled:opacity-60 transition-all hover:-translate-y-0.5">
                    {placing
                      ? <><span className="w-4 h-4 border-2 border-[var(--accent-fg)]/30 border-t-[var(--accent-fg)] rounded-full animate-spin" />Placing Order…</>
                      : payment === 'whatsapp'
                      ? <><Zap className="h-4 w-4" /> Confirm & Open WhatsApp</>
                      : <><CheckCircle2 className="h-4 w-4" /> Place Order · ₹{orderTotal.toLocaleString('en-IN')}</>}
                  </button>
                </div>

                <p className="text-center text-xs text-[var(--fg-subtle)] mt-3">
                  By placing this order you agree to our <a href="/terms" className="underline">Terms</a> & <a href="/returns" className="underline">Return Policy</a>
                </p>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="self-start sticky top-24">
            <div className="card-base p-5">
              <h3 className="font-semibold text-sm text-[var(--fg)] mb-4">
                Order Summary · {itemCount} item{itemCount !== 1 ? 's' : ''}
              </h3>
              <div className="space-y-3 text-sm mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="text-[var(--fg-muted)] line-clamp-1 flex-1">{item.name} ×{item.quantity}</span>
                    <span className="font-medium text-[var(--fg)] shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--border)] pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-[var(--fg-muted)]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[var(--fg-muted)]">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-600 font-semibold' : ''}>{shipping === 0 ? 'FREE' : '₹'+shipping}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t border-[var(--border)]">
                  <span className="text-[var(--fg)]">Total</span>
                  <span className="font-display text-xl text-[var(--fg)]">₹{orderTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Trust signals */}
              <div className="mt-4 space-y-2">
                {[
                  { icon: Shield, text: 'No account needed' },
                  { icon: Phone, text: 'We call to confirm' },
                  { icon: Truck, text: 'Free installation included' },
                ].map(t => (
                  <div key={t.text} className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                    <t.icon className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {t.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
