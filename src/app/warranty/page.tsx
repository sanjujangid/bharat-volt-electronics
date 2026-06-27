import { Metadata } from 'next'
import { Shield, Phone, Mail, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Warranty Information',
  description: 'Bharat Volt product warranties — coverage details, claim process, and support contacts.',
}

const warranties = [
  { product: 'Kitchen Chimneys', period: '2–5 Years', coverage: 'Motor, suction mechanism, auto-clean unit, electrical components', excludes: 'Physical damage, misuse, consumables' },
  { product: 'Water Purifiers', period: '1–3 Years', coverage: 'RO membrane, UV lamp, pressure pump, electronic board', excludes: 'Filter cartridges (consumable), physical damage' },
  // { product: 'Solar Panels', period: '10–25 Years', coverage: '10yr product warranty + 25yr performance guarantee (≥80% output)', excludes: 'Mounting structure, wiring beyond junction box' },
  // { product: 'Solar Inverters', period: '5 Years', coverage: 'All electronic components, IGBT modules, display', excludes: 'Fuses, physical damage, lightning damage' },
  { product: 'Smart Gadgets', period: '1–2 Years', coverage: 'Hardware defects, electronic failure under normal use', excludes: 'Software issues, physical/water damage, accessories' },
  { product: 'LED Lighting', period: '2–3 Years', coverage: 'LED chips, driver electronics, lumen output ≥70%', excludes: 'Surge damage, improper wiring' },
]

export default function WarrantyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/15 flex items-center justify-center mx-auto mb-5">
            <Shield className="h-8 w-8 text-[var(--accent)]" />
          </div>
          <h1 className="font-display text-display-lg text-white mb-4">Warranty Information</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Every Bharat Volt product comes with manufacturer warranty. Here's everything you need to know.
          </p>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Warranty table */}
          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-6">Warranty Coverage by Product</h2>
            <div className="overflow-x-auto rounded-2xl border border-[var(--border)] shadow-[var(--shadow-sm)]">
              <table className="w-full text-sm">
                <thead className="bg-[var(--primary)] text-white">
                  <tr>
                    {['Product Category', 'Warranty Period', 'What\'s Covered', 'Exclusions'].map(h => (
                      <th key={h} className="px-5 py-4 text-left font-semibold text-sm">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {warranties.map((w, i) => (
                    <tr key={i} className="bg-[var(--surface)] hover:bg-[var(--surface-container-low)] transition-colors">
                      <td className="px-5 py-4 font-semibold text-[var(--fg)]">{w.product}</td>
                      <td className="px-5 py-4">
                        <span className="badge-gold">{w.period}</span>
                      </td>
                      <td className="px-5 py-4 text-[var(--fg-muted)] max-w-xs">{w.coverage}</td>
                      <td className="px-5 py-4 text-[var(--fg-muted)] max-w-xs text-xs">{w.excludes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Claim process */}
          <div className="card-base p-6">
            <h2 className="font-display text-xl text-[var(--fg)] mb-5">How to Claim Warranty</h2>
            <div className="space-y-4">
              {[
                { n: 1, t: 'Contact Support', d: 'Call 1800-XXX-XXXX or email warranty@bharatvolt.com with your order ID and issue description.' },
                { n: 2, t: 'Technician Visit', d: 'Our certified technician will visit within 48 hours (metro cities) or 5 days (other cities) to diagnose.' },
                { n: 3, t: 'Repair or Replace', d: 'Based on diagnosis, the product will be repaired on-site or taken to our service centre at no cost to you.' },
                { n: 4, t: 'Completion', d: 'Once repaired, the product is returned and tested in your presence. A service certificate is issued.' },
              ].map(s => (
                <div key={s.n} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] font-bold text-sm shrink-0">{s.n}</div>
                  <div>
                    <div className="font-semibold text-[var(--fg)] mb-0.5">{s.t}</div>
                    <div className="text-sm text-[var(--fg-muted)]">{s.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Phone, label: 'Toll-Free', value: '1800-XXX-XXXX', sub: 'Mon–Sat 9AM–8PM' },
              { icon: Mail, label: 'Email', value: 'warranty@bharatvolt.com', sub: '24-hour response' },
              { icon: Clock, label: 'Response Time', value: '< 48 Hours', sub: 'Metro cities' },
            ].map(c => (
              <div key={c.label} className="card-base p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center shrink-0">
                  <c.icon className="h-5 w-5 text-[var(--accent)]" />
                </div>
                <div>
                  <div className="text-xs text-[var(--fg-muted)] mb-0.5">{c.label}</div>
                  <div className="font-semibold text-[var(--fg)] text-sm">{c.value}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
