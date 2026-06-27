import { Metadata } from 'next'
import Link from 'next/link'
import { RotateCcw, Clock, CheckCircle, AlertCircle, Phone, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Returns & Exchanges',
  description: 'Bharat Volt offers a 10-day hassle-free return policy. Learn how to return or exchange your order.',
}

const steps = [
  { step: '01', title: 'Initiate Return', desc: 'Contact us within 10 days of delivery via email, call, or the website.' },
  { step: '02', title: 'Get Pickup Scheduled', desc: 'We\'ll arrange a free pickup from your address within 24–48 hours.' },
  { step: '03', title: 'Inspection', desc: 'Our team inspects the product within 2 business days of receipt.' },
  { step: '04', title: 'Refund or Exchange', desc: 'Refund to original payment (5–7 days) or exchange dispatched within 24 hours.' },
]

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/15 flex items-center justify-center mx-auto mb-5">
            <RotateCcw className="h-8 w-8 text-[var(--accent)]" />
          </div>
          <h1 className="font-display text-display-lg text-white mb-4">Returns & Exchanges</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Not satisfied? No problem. We offer a 10-day hassle-free return with free pickup.
          </p>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Policy highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Clock, title: '10-Day Window', desc: 'Return within 10 days of delivery' },
              { icon: CheckCircle, title: 'Free Pickup', desc: 'We collect from your doorstep' },
              { icon: CheckCircle, title: 'Fast Refund', desc: 'Refunded in 5–7 business days' },
            ].map(item => (
              <div key={item.title} className="card-base p-5 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <div className="font-semibold text-[var(--fg)] mb-1">{item.title}</div>
                <div className="text-sm text-[var(--fg-muted)]">{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Return process */}
          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-6">How to Return</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map(s => (
                <div key={s.step} className="card-base p-5">
                  <div className="font-display text-3xl font-bold text-[var(--accent)]/30 mb-3">{s.step}</div>
                  <div className="font-semibold text-[var(--fg)] mb-2">{s.title}</div>
                  <div className="text-sm text-[var(--fg-muted)] leading-relaxed">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Conditions */}
          <div className="card-base p-6">
            <h2 className="font-display text-xl text-[var(--fg)] mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-[var(--accent)]" /> Return Conditions
            </h2>
            <ul className="space-y-2 text-sm text-[var(--fg-muted)]">
              {[
                'Product must be unused, in original condition with all accessories.',
                'Original packaging and manufacturer seal must be intact.',
                'Return window is 10 days from the date of delivery.',
                'Consumables (filter cartridges, etc.) cannot be returned once opened.',
                'Products damaged due to misuse or improper installation are not eligible.',
                // 'Solar equipment returns require a site inspection by our technician.',
                'Custom-configured products are non-returnable.',
              ].map((c, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="card-base p-6 text-center">
            <h2 className="font-display text-xl text-[var(--fg)] mb-2">Need Help?</h2>
            <p className="text-[var(--fg-muted)] text-sm mb-5">Our support team is here to assist you with your return.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1800XXXXXXX" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-[var(--shadow-md)]">
                <Phone className="h-4 w-4" /> Call 1800-XXX-XXXX
              </a>
              <a href="mailto:returns@bharatvolt.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border-2)] text-[var(--fg)] font-semibold text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all">
                <Mail className="h-4 w-4" /> returns@bharatvolt.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
