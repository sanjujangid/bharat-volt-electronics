import { Metadata } from 'next'
import Link from 'next/link'
import { Truck, Package, MapPin, Clock, CheckCircle, AlertCircle, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy',
  description: 'Bharat Volt shipping information — delivery timeframes, charges, tracking, and pan-India coverage details.',
}

const deliveryOptions = [
  {
    name: 'Standard Delivery',
    time: '3–5 Business Days',
    charge: 'Free on orders ₹999+',
    chargeBelow: '₹49 for orders below ₹999',
    coverage: 'Rajasthan (all districts)',
    highlight: true,
  },
  {
    name: 'Express Delivery',
    time: '1–2 Business Days',
    charge: '₹149 flat',
    chargeBelow: 'Available in Jaipur',
    coverage: 'Jaipur & Jodhpur',
    highlight: false,
  },
  {
    name: 'Same-Day Delivery',
    time: 'Within 6–8 Hours',
    charge: '₹299 flat',
    chargeBelow: 'Order before 12 PM',
    coverage: 'Jaipur only (expanding)',
    highlight: false,
  },
  {
    name: 'Installation + Delivery',
    time: '2–4 Business Days',
    charge: 'Free on eligible orders',
    chargeBelow: 'See product page for details',
    coverage: '20+ cities (expanding)',
    highlight: false,
  },
]

const heavyItemPolicy = [
  'Kitchen chimneys and water purifiers: delivered + installed by our certified technicians.',
  // 'Solar systems: site survey → custom design → installation by solar-certified engineers.',
  'Large appliances: curbside delivery; indoor placement available at ₹199 extra.',
  'Damage during transit: full replacement dispatched within 24 hours at zero cost.',
]

const restrictions = [
  'We do not ship to J&K, Lakshadweep, and Andaman & Nicobar via express — standard delivery only (7–10 days).',
  'PO boxes and army post offices (APO/FPO) — standard delivery, 10–15 days.',
  'International shipping not currently available.',
]

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">

      {/* Hero */}
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/15 flex items-center justify-center mx-auto mb-5">
            <Truck className="h-8 w-8 text-[var(--accent)]" />
          </div>
          <h1 className="font-display text-display-lg text-white mb-4">Shipping & Delivery</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Fast, reliable, and secure delivery across Rajasthan.
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Truck, title: 'Free Shipping', sub: 'On orders above ₹999' },
              { icon: Clock, title: '3–5 Day Delivery', sub: 'Rajasthan standard' },
              { icon: MapPin, title: 'All Districts', sub: 'Complete Rajasthan coverage' },
              { icon: Shield, title: 'Insured Transit', sub: 'Zero damage liability' },
            ].map(item => (
              <div key={item.title} className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center shrink-0">
                  <item.icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-[var(--fg)]">{item.title}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Delivery options */}
          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-6 flex items-center gap-3">
              <div className="accent-line-h" /> Delivery Options
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {deliveryOptions.map(opt => (
                <div key={opt.name} className={`card-base p-5 relative overflow-hidden ${opt.highlight ? 'border-[var(--accent)]/30 bg-[var(--accent)]/[0.02]' : ''}`}>
                  {opt.highlight && (
                    <div className="absolute top-0 right-0 bg-[var(--accent)] text-[var(--primary)] text-[0.6rem] font-bold px-3 py-1 rounded-bl-xl">
                      Most Popular
                    </div>
                  )}
                  <Package className="h-6 w-6 text-[var(--accent)] mb-3" strokeWidth={1.75} />
                  <h3 className="font-semibold text-[var(--fg)] mb-2">{opt.name}</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[var(--fg-muted)] shrink-0" />
                      <span className="text-[var(--fg)] font-medium">{opt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" />
                      <span className="text-[var(--fg)]">{opt.charge}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-3.5 w-3.5 text-[var(--fg-muted)] shrink-0" />
                      <span className="text-[var(--fg-muted)] text-xs">{opt.chargeBelow}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[var(--fg-muted)] shrink-0" />
                      <span className="text-[var(--fg-muted)] text-xs">{opt.coverage}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Heavy items */}
          <div className="card-base p-6">
            <h2 className="font-display text-xl text-[var(--fg)] mb-4">Large & Heavy Items</h2>
            <ul className="space-y-3">
              {heavyItemPolicy.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[var(--fg-muted)]">
                  <CheckCircle className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Order tracking */}
          <div className="card-base p-6">
            <h2 className="font-display text-xl text-[var(--fg)] mb-4">Tracking Your Order</h2>
            <div className="space-y-4">
              {[
                { step: '1', title: 'Order Confirmed', desc: 'You receive a confirmation SMS + email with your order ID immediately.' },
                { step: '2', title: 'Processing', desc: 'Our warehouse team picks, packs, and quality-checks your order within 24 hours.' },
                { step: '3', title: 'Dispatched', desc: 'You receive an SMS with AWB number and courier partner tracking link.' },
                { step: '4', title: 'Out for Delivery', desc: 'Courier sends a call/SMS on delivery day. Someone must be available to receive.' },
                { step: '5', title: 'Delivered', desc: 'Product delivered and delivery confirmation sent. Rate your experience!' },
              ].map(s => (
                <div key={s.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] font-bold text-sm shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--fg)] text-sm mb-0.5">{s.title}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Restrictions */}
          <div className="card-base p-5 border-l-4 border-amber-400 bg-amber-50/50 dark:bg-amber-950/10">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[var(--fg)] mb-2">Delivery Restrictions</div>
                <ul className="space-y-1.5">
                  {restrictions.map((r, i) => (
                    <li key={i} className="text-sm text-[var(--fg-muted)]">• {r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Help */}
          <div className="card-base p-6 text-center">
            <h3 className="font-display text-lg text-[var(--fg)] mb-2">Shipping Question?</h3>
            <p className="text-[var(--fg-muted)] text-sm mb-5">
              Track your order or speak to our logistics team for any delivery concern.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/orders" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all">
                Track My Order
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[var(--border-2)] text-[var(--fg)] font-semibold text-sm hover:border-[var(--accent)] transition-all">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
