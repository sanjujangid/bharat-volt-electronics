'use client'

import Link from 'next/link'
import { CATEGORIES } from '@/lib/data'
import { Wind, Droplet, Snowflake, Fan, Lightbulb, Plug, Package, ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'

export default function ShopByCategory() {
  return (
    <section className="section-pad" style={{ background: 'var(--surface-container-low)' }}>
      <div className="container">
        {/* Section header — accent bar + Manrope heading */}
        <div className="flex items-start gap-4 mb-12">
          <div className="accent-bar h-14 mt-1" />
          <div>
            <p className="bv-label text-[var(--accent)] mb-2">BROWSE COLLECTION</p>
            <h2 className="bv-h2 text-[var(--fg)]">Shop by Category</h2>
            <p className="text-[var(--fg-muted)] mt-2 max-w-md text-[0.9375rem] leading-relaxed">
              Curated premium electronics and home appliances — cutting-edge technology with elegant aesthetics.
            </p>
          </div>
        </div>

        {/* Cards — 8px radius per spec, minimal no-border design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon === 'Wind' ? Wind : 
                         cat.icon === 'Droplet' ? Droplet :
                         cat.icon === 'Snowflake' ? Snowflake :
                         cat.icon === 'Fan' ? Fan :
                         cat.icon === 'Lightbulb' ? Lightbulb :
                         cat.icon === 'Plug' ? Plug : Package
            return (
            <Link key={cat.slug} href={'/categories/' + cat.slug}
              className={cn('group card-product flex flex-col p-6 cursor-pointer animate-fadeUp')}
              style={{ animationDelay: `${i * 80}ms` }}>

              {/* Icon — grey container per spec */}
              <div className="w-12 h-12 rounded-xl bg-[var(--surface-container)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/12 transition-colors">
                <Icon className="h-6 w-6 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors" strokeWidth={1.75} />
              </div>

              {/* Name — H3 Manrope */}
              <h3 className="text-base font-semibold text-[var(--fg)] leading-tight mb-1.5"
                style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600 }}>
                {cat.name}
              </h3>

              {/* Desc */}
              <p className="text-sm text-[var(--fg-subtle)] leading-relaxed mb-5 flex-1">{cat.desc}</p>

              {/* Count chip — grey bg + navy text per spec */}
              <div className="flex items-center justify-between">
                <span className="chip">{cat.count}</span>
                <ArrowRight className="h-4 w-4 text-[var(--fg-subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </Link>
          )})}
        </div>

        <div className="mt-8 text-center">
          <Link href="/categories" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-deep)] transition-colors group">
            View all categories <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
