'use client'

import { Wrench, Droplet, Wind, Fan, MapPin, Zap, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

const SERVICES = [
  { icon: Droplet, title: 'RO Installation', desc: 'Expert fitting & TDS calibration' },
  { icon: Wrench, title: 'RO Service & Repair', desc: 'Filter changes & leakage fixes' },
  { icon: Wind, title: 'Chimney Installation', desc: 'Core cutting & ducting solutions' },
  { icon: CheckCircle2, title: 'Chimney Deep Clean', desc: 'Chemical wash & degreasing' },
  { icon: Fan, title: 'Cooler Repair', desc: 'Motor rewinding & pad replacement' },
  { icon: Zap, title: 'Electrical Fittings', desc: 'Wiring, MCB setup & board fixes' },
  { icon: MapPin, title: 'Free Site Visit', desc: 'Pre-installation home inspection' },
]

export default function ServicesSection() {
  return (
    <section className="section-pad bg-[var(--surface-container-low)]">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <div className="accent-bar h-14 mt-1" />
            <div>
              <p className="bv-label text-[var(--accent)] mb-2">LOCAL EXPERTISE</p>
              <h2 className="bv-h2 text-[var(--fg)]">Professional Services</h2>
              <p className="text-[var(--fg-muted)] mt-1 text-sm max-w-lg leading-relaxed">
                Unlike online marketplaces, we don't just sell products. We install, maintain, and repair them right at your doorstep in Jaipur.
              </p>
            </div>
          </div>
          <Link href="https://wa.me/919876543210?text=I need to book a service" target="_blank" className="hidden sm:flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold btn-gold rounded-lg">
            Book a Service
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SERVICES.map((s, i) => (
            <div key={i} className="card-base p-6 group hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 group-hover:bg-[var(--primary)] transition-colors border border-[var(--border)] group-hover:border-[var(--primary)]">
                <s.icon className="h-6 w-6 text-[var(--primary)] group-hover:text-white transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-[var(--fg)] mb-2 leading-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>{s.title}</h3>
              <p className="text-xs text-[var(--fg-muted)] leading-relaxed mb-4">{s.desc}</p>
              <Link href={'https://wa.me/919876543210?text=I am looking to book: '+s.title} target="_blank" className="text-xs font-semibold text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1">
                Book Now <span>→</span>
              </Link>
            </div>
          ))}
        </div>
        
        <div className="mt-6 sm:hidden">
          <Link href="https://wa.me/919876543210?text=I need to book a service" target="_blank" className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold btn-gold rounded-lg">
            Book a Service
          </Link>
        </div>
      </div>
    </section>
  )
}
