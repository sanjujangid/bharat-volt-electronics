'use client'

import { ShieldCheck, Wrench, Tag, Headphones, Store, Shield } from 'lucide-react'

const REASONS = [
  { icon: ShieldCheck, title: 'Genuine Products', desc: '100% authentic products sourced directly from authorized brand distributors.', stat: 'Top Quality' },
  { icon: Wrench,      title: 'Installation Available', desc: 'Expert doorstep installation by our certified technicians for chimneys and RO systems.', stat: 'Same Day Jaipur' },
  { icon: Tag,         title: 'Affordable Pricing', desc: 'Get the best competitive prices locally without compromising on quality or service.', stat: 'Best Value' },
  { icon: Headphones,  title: 'After Sales Support', desc: 'Dedicated technical support team available to assist you with any post-purchase needs.', stat: 'Always Here' },
  { icon: Store,       title: 'Local Showroom', desc: 'Visit our physical store in Jaipur to experience our premium electronics firsthand.', stat: 'Jaipur Based' },
  { icon: Shield,      title: 'Warranty Support', desc: 'Comprehensive manufacturer warranties with full assistance on all your warranty claims.', stat: 'Up to 10 Years' },
]

const STATS = [
  { value: '100+', label: 'Happy Customers' },
  { value: '4.8 / 5',  label: 'Customer Rating' },
  { value: 'Jaipur',    label: 'District Service' },
  { value: '10 Yrs',  label: 'Max Warranty' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container">
        {/* Header */}
        <div className="flex items-start gap-4 mb-12">
          <div className="accent-bar h-14 mt-1" />
          <div>
            <p className="bv-label text-[var(--accent)] mb-2">WHY CHOOSE US</p>
            <h2 className="bv-h2 text-[var(--fg)]">Why Bharat Volt?</h2>
            <p className="text-[var(--fg-muted)] mt-2 max-w-md text-[0.9375rem] leading-relaxed">
              We combine the polished feel of premium electronics retailers with the trust of a local showroom.
            </p>
          </div>
        </div>

        {/* Stat bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {STATS.map(s => (
            <div key={s.label} className="card-base p-5 text-center border-t-2" style={{ borderTopColor: 'var(--accent)' }}>
              <div className="font-bold text-3xl text-[var(--fg)] mb-1.5" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>{s.value}</div>
              <p className="bv-label text-[var(--fg-subtle)]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r, i) => (
            <div key={i} className="card-base p-7 group hover:shadow-[var(--shadow-md)] hover:-translate-y-1 transition-all duration-250">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--primary)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)] transition-colors duration-250">
                  <r.icon className="h-5 w-5 text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--fg)] leading-snug" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700 }}>{r.title}</h3>
                  <p className="text-[0.65rem] font-bold mt-0.5" style={{ color: 'var(--accent)', letterSpacing: '0.06em' }}>{r.stat}</p>
                </div>
              </div>
              <p className="text-base text-[var(--fg-muted)] leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
