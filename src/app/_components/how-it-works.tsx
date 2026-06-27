'use client'

import Link from 'next/link'
import { MessageCircle, Phone, Package, Truck, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { WhatsAppCTA } from '@/components/whatsapp/widget'

const STEPS = [
  {
    n: '01', icon: Package,
    title: 'Choose Your Product',
    desc: 'Browse our curated range. Compare models side-by-side. Find the right fit for your home and budget.',
    bg: 'bg-[var(--primary)]/5',
  },
  {
    n: '02', icon: MessageCircle,
    title: 'Express Your Interest',
    desc: 'Click "Get This Product" — just 3 fields: name, phone, city. No account, no password. 30 seconds.',
    bg: 'bg-[var(--accent)]/8',
  },
  {
    n: '03', icon: Phone,
    title: 'We Call Within 2 Hours',
    desc: 'Our expert calls or WhatsApps you to confirm availability, delivery date, and answer any questions.',
    bg: 'bg-[var(--primary)]/5',
  },
  {
    n: '04', icon: Truck,
    title: 'Delivered & Installed',
    desc: 'Pay securely via UPI, card link, or COD. We deliver and install at your doorstep — no extra charge.',
    bg: 'bg-[var(--accent)]/8',
  },
]

export default function HowItWorks() {
  return (
    <section className="section-pad" style={{ background: 'var(--surface-container-low)' }}>
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="accent-line" />
            <p className="bv-label text-[var(--accent)]">No account needed</p>
            <span className="accent-line" />
          </div>
          <h2 className="bv-h2 text-[var(--fg)] mb-4">
            Order in 60 Seconds,{' '}
            <span className="text-gradient-gold">Delivered with Care</span>
          </h2>
          <p className="text-[var(--fg-muted)] text-[0.9375rem] leading-relaxed">
            We removed all the friction. No checkout forms, no account creation, no payment anxiety.
            Just you, us, and the right product for your home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(100%-1rem)] w-10 h-px bg-[var(--border-2)] z-10">
                  <ArrowRight className="h-3 w-3 text-[var(--outline-variant)] absolute right-0 -top-1.5" />
                </div>
              )}
              <div className={cn('h-full p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]', s.bg, 'border border-[var(--border)]')}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-14 h-14 rounded-xl bg-[var(--primary)] flex items-center justify-center shrink-0">
                    <s.icon className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.75} />
                  </div>
                  <span className="font-bold text-3xl text-[var(--outline-variant)] leading-none select-none" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900 }}>{s.n}</span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--fg)] mb-2.5" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700 }}>{s.title}</h3>
                <p className="text-[var(--fg-muted)] text-base leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/products" className="btn-primary rounded-lg px-8 py-3.5 text-sm">
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
          <WhatsAppCTA text="Hi! I'd like to know more about your products before buying." label="Chat with us first" className="rounded-lg px-8 py-3.5 text-sm" />
          <Link href="/compare" className="btn-outline rounded-lg px-8 py-3.5 text-sm">
            Compare Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
