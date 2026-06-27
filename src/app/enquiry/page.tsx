'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  CheckCircle2, ArrowLeft, Phone, MessageCircle, Zap,
  MapPin, User, Package, ChevronRight, Clock, Truck, Shield
} from 'lucide-react'
import { cn } from '@/lib/utils'

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? '919800000000'

type Step = 'details' | 'confirm' | 'done'

function openWhatsApp(msg: string) {
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

function EnquiryForm() {
  const params = useSearchParams()
  const productName = params.get('product') ?? 'Selected Product'
  const productPrice = params.get('price') ?? ''
  const productSlug = params.get('slug') ?? ''

  const [step, setStep] = useState<Step>('details')
  const [form, setForm] = useState({ name: '', phone: '', city: '', pincode: '', message: '' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k: keyof typeof form, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e: Partial<typeof form> = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Enter your full name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit mobile number'
    if (!form.city.trim()) e.city = 'Enter your city'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 700))
    setSubmitting(false)
    setStep('confirm')
  }

  const handleConfirm = () => {
    const waMsg = [
      `Hi Bharat Volt! I'd like to order:`,
      ``,
      `🛍️ Product: ${productName}${productPrice ? ` (₹${productPrice})` : ''}`,
      ``,
      `📋 My details:`,
      `• Name: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• City: ${form.city}${form.pincode ? `, ${form.pincode}` : ''}`,
      form.message ? `• Note: ${form.message}` : '',
      ``,
      `Please confirm availability and delivery timeline. Thanks!`,
    ].filter(Boolean).join('\n')

    openWhatsApp(waMsg)
    setStep('done')
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] py-8 px-4">
      <div className="max-w-xl mx-auto">

        {/* Back */}
        {productSlug && (
          <Link href={'/products/' + productSlug} className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] mb-6 transition-colors group">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to product
          </Link>
        )}

        {/* Progress */}
        {step !== 'done' && (
          <div className="flex items-center gap-2 mb-8">
            {(['details', 'confirm'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
                <div className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  step === s || (s === 'details' && step === 'confirm')
                    ? 'bg-[var(--accent)] text-[var(--primary)]'
                    : 'bg-[var(--surface-container-low)] text-[var(--fg-muted)]'
                )}>
                  {s === 'details' && step === 'confirm' ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                </div>
                <span className={cn('text-xs font-medium capitalize', step === s ? 'text-[var(--fg)]' : 'text-[var(--fg-subtle)]')}>
                  {s === 'details' ? 'Your Details' : 'Confirm & Send'}
                </span>
                {i === 0 && <div className="flex-1 h-px bg-[var(--border)]" />}
              </div>
            ))}
          </div>
        )}

        {/* Product summary */}
        {step !== 'done' && (
          <div className="card-base p-4 mb-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[rgba(197,160,89,0.12)] flex items-center justify-center shrink-0">
              <Package className="h-6 w-6 text-[var(--accent)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-[var(--fg-subtle)] font-semibold uppercase tracking-wider mb-0.5">Your Selection</div>
              <div className="font-semibold text-[var(--fg)] text-sm leading-snug">{productName}</div>
              {productPrice && (
                <div className="font-display font-bold text-lg text-[var(--fg)] mt-0.5">₹{Number(productPrice).toLocaleString('en-IN')}</div>
              )}
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                No payment now
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Details */}
        {step === 'details' && (
          <div className="card-base p-8 space-y-6">
            <div>
              <h1 className="font-display font-bold text-xl text-[var(--fg)]">Your delivery details</h1>
              <p className="text-sm text-[var(--fg-muted)] mt-1">
                Just 3 fields — we'll call you within 2 hours to confirm delivery & payment.
              </p>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[var(--fg)]">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
                <input
                  type="text" value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="e.g. Rahul Kumar"
                  className={cn(
                    'w-full pl-10 pr-4 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all',
                    errors.name ? 'border-red-400 focus:ring-2 focus:ring-red-200' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
                  )}
                />
              </div>
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[var(--fg)]">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-[var(--fg-muted)]">
                  <span className="text-sm">🇮🇳</span>
                  <span className="text-sm font-medium">+91</span>
                  <div className="w-px h-4 bg-[var(--border)]" />
                </div>
                <input
                  type="tel" value={form.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  className={cn(
                    'w-full pl-[4.5rem] pr-4 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all font-mono tracking-wider',
                    errors.phone ? 'border-red-400 focus:ring-2 focus:ring-red-200' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
                  )}
                />
              </div>
              {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
              <p className="text-xs text-[var(--fg-subtle)]">We'll call or WhatsApp this number to confirm your order.</p>
            </div>

            {/* City + PIN */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[var(--fg)]">City <span className="text-red-500">*</span></label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
                  <input
                    type="text" value={form.city} onChange={e => set('city', e.target.value)}
                    placeholder="Jaipur"
                    className={cn(
                      'w-full pl-9 pr-3 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all',
                      errors.city ? 'border-red-400' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
                    )}
                  />
                </div>
                {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[var(--fg)]">PIN Code</label>
                <input
                  type="text" value={form.pincode} onChange={e => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="302001"
                  className="w-full px-3 py-3 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15 transition-all font-mono"
                />
              </div>
            </div>

            {/* Optional message */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[var(--fg-muted)]">Any specific requirements? <span className="text-[var(--fg-subtle)]">(optional)</span></label>
              <textarea
                value={form.message} onChange={e => set('message', e.target.value)}
                placeholder="e.g. Installation on first floor, preferred delivery time: morning..."
                rows={2}
                className="w-full px-4 py-3 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15 transition-all resize-none"
              />
            </div>

            {/* CTA */}
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-bold text-sm shadow-[var(--shadow-gold)] hover:bg-[#b8913f] disabled:opacity-70 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              {submitting
                ? <><span className="w-4 h-4 border-2 border-[var(--accent-fg)]/30 border-t-[var(--accent-fg)] rounded-full animate-spin" /> Processing...</>
                : <><Zap className="h-4 w-4" /> Continue to Confirm</>
              }
            </button>

            {/* Trust strip */}
            <div className="flex items-center justify-center gap-5 pt-1 text-[var(--fg-subtle)]">
              {[
                { icon: Shield, text: 'No payment now' },
                { icon: Phone, text: 'We call to confirm' },
                { icon: Truck, text: 'Free installation' },
              ].map(t => (
                <div key={t.text} className="flex items-center gap-1.5 text-xs">
                  <t.icon className="h-3.5 w-3.5" /> {t.text}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Confirm */}
        {step === 'confirm' && (
          <div className="card-base p-8 space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl text-[var(--fg)]">Confirm & send to WhatsApp</h2>
              <p className="text-sm text-[var(--fg-muted)] mt-1">
                Your enquiry will be sent directly to our team on WhatsApp. We'll confirm within 2 hours.
              </p>
            </div>

            {/* Summary card */}
            <div className="bg-[var(--surface-container-low)] rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-bold text-[var(--fg-subtle)] uppercase tracking-wider mb-3">Order Summary</div>
              {[
                { label: 'Product', value: productName },
                { label: 'Name', value: form.name },
                { label: 'Phone', value: '+91 ' + form.phone },
                { label: 'City', value: form.city + (form.pincode ? ' - ' + form.pincode : '') },
                form.message ? { label: 'Note', value: form.message } : null,
              ].filter(Boolean).map(item => (
                <div key={item!.label} className="flex gap-3 text-sm">
                  <span className="text-[var(--fg-subtle)] w-16 shrink-0">{item!.label}</span>
                  <span className="text-[var(--fg)] font-medium">{item!.value}</span>
                </div>
              ))}
            </div>

            {/* How it works */}
            <div className="space-y-2">
              {[
                { n: 1, text: 'Your enquiry opens in WhatsApp — tap Send' },
                { n: 2, text: 'Our team confirms stock & delivery timeline' },
                { n: 3, text: 'Pay securely via UPI / card link — or COD' },
                { n: 4, text: 'Product delivered with free installation' },
              ].map(s => (
                <div key={s.n} className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
                  <div className="w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--primary)] flex items-center justify-center text-[0.6rem] font-black shrink-0">
                    {s.n}
                  </div>
                  {s.text}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep('details')}
                className="flex-1 py-3.5 rounded-xl border border-[var(--border)] text-[var(--fg-muted)] text-sm font-semibold hover:border-[var(--border-2)] hover:text-[var(--fg)] transition-all"
              >
                ← Edit details
              </button>
              <button
                onClick={handleConfirm}
                className="flex-[2] flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
                style={{ background: '#25D366', boxShadow: '0 4px 18px rgba(37,211,102,0.35)' }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.878L.057 23.5l5.803-1.437A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.816 9.816 0 01-5.003-1.372l-.361-.214-3.72.921.958-3.595-.236-.371A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                Open WhatsApp & Send
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Done */}
        {step === 'done' && (
          <div className="card-base p-8 text-center animate-fadeUp">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="h-9 w-9 text-emerald-500" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[var(--fg)] mb-2">Enquiry Sent!</h2>
            <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-6">
              Your enquiry has been sent to our team on WhatsApp. We'll get back to you within <strong className="text-[var(--fg)]">2 hours</strong> to confirm availability, pricing, and delivery.
            </p>
            <div className="bg-[var(--surface-container-low)] rounded-xl p-4 text-left space-y-2 mb-6">
              <div className="text-xs font-bold text-[var(--fg-subtle)] uppercase tracking-wider mb-2">What happens next</div>
              {[
                { icon: Clock, text: 'Our team calls/messages you within 2 hours' },
                { icon: Package, text: 'We confirm stock, delivery date & installation' },
                { icon: Shield, text: 'Pay securely once you\'re satisfied — COD available' },
              ].map(s => (
                <div key={s.text} className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
                  <s.icon className="h-4 w-4 text-emerald-500 shrink-0" /> {s.text}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <Link href="/products" className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-2)] transition-all text-center">
                Browse more
              </Link>
              <Link href="/" className="flex-1 py-3 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:bg-[#0d1c32] transition-all text-center">
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function EnquiryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg)] flex items-center justify-center text-[var(--fg-muted)]">Loading...</div>}>
      <EnquiryForm />
    </Suspense>
  )
}
