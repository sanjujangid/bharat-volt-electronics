'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, Headphones, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'

// Note: metadata must be in a separate server component; inline here for reference
// export const metadata: Metadata = { title: 'Contact Us', ... }

const contactCards = [
  {
    icon: Phone,
    title: 'Phone Support',
    lines: ['1800-XXX-XXXX (Toll Free)', '+91-98XXX-XXXXX'],
    note: 'Monday–Saturday, 9AM–8PM IST',
    action: { label: 'Call Now', href: 'tel:1800XXXXXXX' },
    color: 'bg-blue-50 text-blue-600 [data-theme="dark"]:bg-blue-950/30 [data-theme="dark"]:text-blue-400',
  },
  {
    icon: Mail,
    title: 'Email Support',
    lines: ['support@bharatvolt.com', 'sales@bharatvolt.com'],
    note: '24-hour response guaranteed',
    action: { label: 'Send Email', href: 'mailto:support@bharatvolt.com' },
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: MapPin,
    title: 'Visit Our Store',
    lines: ['Bharat Volt Showroom', 'Nangal Jaisa Bohra, Laxmi Nagar, Niwaru Road, Jhotwara, Jaipur – 303102'],
    note: 'Mon–Sun 09AM-08PM',
    action: { label: 'Get Directions', href: 'https://maps.google.com' },
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Wrench,
    title: 'Service Centre',
    lines: ['service@bharatvolt.com', '1800-XXX-XXXX Ext. 2'],
    note: 'Technician visits within 48 hrs',
    action: { label: 'Book Service', href: '/warranty' },
    color: 'bg-violet-50 text-violet-600',
  },
]

const subjectOptions = [
  'Product Enquiry',
  'Order Status',
  'Installation Booking',
  'Warranty Claim',
  'Return / Exchange',
  // 'Solar Subsidy Enquiry',
  'Bulk / Corporate Order',
  'Partnership / Dealership',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Partial<typeof form>>({})

  const validate = () => {
    const e: Partial<typeof form> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.subject) e.subject = 'Please select a subject'
    if (form.message.trim().length < 20) e.message = 'Please write at least 20 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1400))
    setStatus('success')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">

      {/* Hero */}
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <div className="badge-gold mb-4">Get in Touch</div>
          <h1 className="font-display text-display-lg text-white mb-4">We're Here to Help</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Questions about a product, need installation help, or want to track your order?
            Our expert team responds within 2 hours.
          </p>
        </div>
      </div>

      {/* Contact cards */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactCards.map((c) => (
              <div key={c.title} className="card-base p-5 group hover:border-[var(--accent)]/40">
                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors', c.color)}>
                  <c.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-semibold text-[var(--fg)] mb-2">{c.title}</h3>
                {c.lines.map(l => (
                  <p key={l} className="text-sm text-[var(--fg)] leading-snug">{l}</p>
                ))}
                <p className="text-xs text-[var(--fg-muted)] mt-1 mb-4">{c.note}</p>
                <Link
                  href={c.action.href}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1"
                  {...(c.action.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {c.action.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container section-pad">
        <div className="grid lg:grid-cols-5 gap-12">

          {/* Contact Form — 3 cols */}
          <div className="lg:col-span-3">
            <div className="flex items-start gap-4 mb-8">
              <div className="accent-bar mt-1" />
              <div>
                <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-2">Contact Form</p>
                <h2 className="font-display text-display-sm text-[var(--fg)]">Send Us a Message</h2>
              </div>
            </div>

            {status === 'success' ? (
              <div className="card-base p-10 text-center animate-fadeIn">
                <CheckCircle className="h-14 w-14 text-green-500 mx-auto mb-4" />
                <h3 className="font-display text-xl text-[var(--fg)] mb-2">Message Sent!</h3>
                <p className="text-[var(--fg-muted)] text-sm mb-6 max-w-sm mx-auto">
                  Thank you for reaching out. Our team will respond to your query within 2 business hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Rahul Sharma"
                      className={cn(
                        'w-full bg-[var(--input-bg)] border rounded-xl px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] outline-none transition-all font-body',
                        errors.name ? 'border-red-400 focus:border-red-500' : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/10'
                      )}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/10 transition-all font-body"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="rahul@example.com"
                    className={cn(
                      'w-full bg-[var(--input-bg)] border rounded-xl px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] outline-none transition-all font-body',
                      errors.email ? 'border-red-400' : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/10'
                    )}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className={cn(
                      'w-full bg-[var(--input-bg)] border rounded-xl px-4 py-3 text-sm text-[var(--fg)] outline-none transition-all font-body appearance-none cursor-pointer',
                      errors.subject ? 'border-red-400' : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/10'
                    )}
                  >
                    <option value="">Select a subject…</option>
                    {subjectOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Please describe your query in detail so we can assist you better…"
                    rows={5}
                    className={cn(
                      'w-full bg-[var(--input-bg)] border rounded-xl px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] outline-none transition-all font-body resize-none',
                      errors.message ? 'border-red-400' : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/10'
                    )}
                  />
                  <div className="flex items-center justify-between mt-1">
                    {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : <span />}
                    <span className="text-xs text-[var(--fg-muted)]">{form.message.length} chars</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-[0.9375rem] shadow-[var(--shadow-navy)] hover:bg-[var(--primary-light)] hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {status === 'loading' ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending…</>
                  ) : (
                    <><Send className="h-4 w-4" /> Send Message</>
                  )}
                </button>

                <p className="text-xs text-[var(--fg-muted)] text-center">
                  By submitting this form you agree to our{' '}
                  <Link href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</Link>.
                  We respond within 2 business hours.
                </p>
              </form>
            )}
          </div>

          {/* Right panel — 2 cols */}
          <div className="lg:col-span-2 space-y-6">

            {/* Hours */}
            <div className="card-base p-6">
              <h3 className="font-semibold text-[var(--fg)] mb-4 flex items-center gap-2">
                <Clock className="h-4.5 w-4.5 text-[var(--accent)]" /> Business Hours
              </h3>
              <div className="space-y-2.5">
                {[
                  { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
                  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
                  { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
                  { day: 'Public Holidays', time: 'Closed' },
                ].map(h => (
                  <div key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-[var(--fg-muted)]">{h.day}</span>
                    <span className={cn('font-medium', h.time === 'Closed' ? 'text-red-500' : 'text-[var(--fg)]')}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-200 dark:bg-green-950/20 dark:border-green-900">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
                <span className="text-xs font-medium text-green-700 dark:text-green-400">
                  Online chat & email support available 24/7
                </span>
              </div>
            </div>

            {/* Quick contact options */}
            <div className="card-base p-6">
              <h3 className="font-semibold text-[var(--fg)] mb-4 flex items-center gap-2">
                <MessageSquare className="h-4.5 w-4.5 text-[var(--accent)]" /> Quick Help
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Track Your Order', href: '/orders', icon: '📦' },
                  { label: 'Book Installation', href: '/contact?subject=installation', icon: '🔧' },
                  { label: 'Claim Warranty', href: '/warranty', icon: '🛡' },
                  { label: 'View FAQs', href: '/faq', icon: '❓' },
                  { label: 'Return a Product', href: '/returns', icon: '↩' },
                ].map(q => (
                  <Link
                    key={q.label}
                    href={q.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--surface-container-low)] transition-colors group"
                  >
                    <span className="text-base">{q.icon}</span>
                    <span className="text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {q.label}
                    </span>
                    <span className="ml-auto text-[var(--fg-muted)] group-hover:text-[var(--accent)] text-sm">→</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="rounded-2xl p-5 bg-green-600 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg">💬</div>
                <div>
                  <div className="font-semibold text-sm">WhatsApp Support</div>
                  <div className="text-white/70 text-xs">Fastest response — typically under 10 mins</div>
                </div>
              </div>
              <a
                href="https://wa.me/919800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-2.5 rounded-xl bg-white text-green-700 font-semibold text-sm hover:bg-green-50 transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
