import { Metadata } from 'next'
import Link from 'next/link'
import { Wind, Droplets, Sun, Zap, Sparkles, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'All Categories — Bharat Volt Electronics',
  description: 'Browse our curated categories: kitchen chimneys, water purifiers, gadgets, LED lighting.',
}

const CATS = [
  { name:'Kitchen Chimneys', slug:'chimneys', icon:Wind,     desc:'Auto-clean technology with powerful suction. Whisper-quiet operation.', count:'50+', features:['Auto-Clean','1500 m3/h','5-Yr Warranty'], bg:'var(--primary)' },
  { name:'Water Purifiers',  slug:'ro',       icon:Droplets, desc:'RO+UV+UF+Alkaline with mineral retention. NSF certified purity.',        count:'30+', features:['RO+UV+UF','Mineral Retention','NSF Certified'], bg:'#0e2a4a' },
  // { name:'Solar Equipment',  slug:'solar',    icon:Sun,      desc:'PM Surya Ghar subsidy. Cut electricity bills by up to 90%.',             count:'25+', features:['30% Subsidy','Free Install','25-Yr Perf'], bg:'#1a1a0a' },
  { name:'Smart Gadgets',    slug:'gadgets',  icon:Zap,      desc:'AI-powered home automation compatible with Alexa and Google Home.',       count:'40+', features:['Alexa','App Control','Energy Monitor'], bg:'#160a2a' },
  { name:'LED Lighting',     slug:'lighting', icon:Sparkles, desc:'BEE 5-star rated. Up to 85% electricity savings over incandescents.',     count:'35+', features:['BEE 5-Star','50K Hr Life','Smart Dim'], bg:'#0a1a14' },
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
        <div className="container py-10">
          <nav className="text-xs text-[var(--fg-subtle)] mb-3 flex items-center gap-1.5">
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[var(--fg)] font-medium">Categories</span>
          </nav>
          <div className="flex items-start gap-4">
            <div className="accent-bar h-12 mt-1" />
            <div>
              <p className="bv-label text-[var(--accent)] mb-1.5">BROWSE COLLECTION</p>
              <h1 className="bv-h2 text-[var(--fg)]">All Categories</h1>
              <p className="text-[var(--fg-muted)] mt-1 text-sm">4 categories · 15+ premium products</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-10 space-y-4">
        {CATS.map((cat) => (
          <Link key={cat.slug} href={'/categories/' + cat.slug}
            className="group flex flex-col sm:flex-row rounded-2xl overflow-hidden border border-[var(--border)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 transition-all duration-250 bg-[var(--card-bg)]">
            <div className="sm:w-48 lg:w-60 h-36 sm:h-auto flex items-center justify-center shrink-0 relative"
              style={{ background: cat.bg }}>
              <cat.icon className="h-14 w-14 opacity-20 text-white" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <cat.icon className="h-7 w-7 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-bold text-xl text-[var(--fg)]"
                    style={{ fontFamily:'Manrope,sans-serif', fontWeight:700 }}>{cat.name}</h2>
                  <span className="chip">{cat.count} Products</span>
                </div>
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-3">{cat.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.features.map(f => <span key={f} className="chip chip-gold">{f}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm group-hover:text-[var(--accent)] transition-colors shrink-0"
                style={{ letterSpacing:'0.02em' }}>
                Shop Now <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
