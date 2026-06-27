'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Shield, Truck, Award } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const SLIDES = [
  {
    eyebrow: 'Jaipur\'s Trusted Showroom',
    title: 'Complete Home Electronics',
    titleAccent: 'Solutions',
    sub: 'Kitchen Chimneys • RO Systems • Coolers • Geysers • Fans • Installation Services',
    cta: 'Shop Products',   ctaHref: '/products',
    cta2: 'WhatsApp Now', cta2Href: 'https://wa.me/919876543210',
    badge: 'Local Experts',
    stats: [{ l: 'Happy Customers', v: '100+' }, { l: 'Delivery', v: 'Same Day' }, { l: 'Warranty', v: '5 Years' }],
  }
]

const TRUST = [
  { icon: Shield, text: '5-Year Warranty' },
  { icon: Truck,  text: 'Free Installation' },
  { icon: Award,  text: '4.8 / 5 Rated' },
]

export default function HeroBanner() {
  const [cur,    setCur]    = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setCur(c => (c + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [paused])

  const s = SLIDES[cur]

  return (
    <section className="relative overflow-hidden gradient-hero bg-[var(--primary)]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>

      {/* Subtle dot-grid texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />

      {/* Glow effect */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 75% 40%, var(--accent-muted) 0%, transparent 60%)' }} />

      <div className="container relative z-10">
        <div className="flex flex-col justify-center min-h-[640px] sm:min-h-[700px] py-24 sm:py-32">
          <AnimatePresence mode="wait">
            <motion.div 
              key={cur}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, staggerChildren: 0.1 }}
              className="max-w-[640px]"
            >

              {/* Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-5"
              >
                <span className="badge badge-gold">{s.badge}</span>
                <span className="text-white/85 text-xs font-medium">{s.eyebrow}</span>
              </motion.div>

              {/* H1 */}
              <motion.h1 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="mb-5 text-white"
                style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.025em' }}
              >
                {s.title}{' '}
                <span style={{ color: 'var(--accent)' }}>{s.titleAccent}</span>
              </motion.h1>

              {/* Body */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="text-white/65 text-lg sm:text-xl leading-relaxed mb-10 max-w-[540px]"
              >
                {s.sub}
              </motion.p>

              {/* CTAs */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                <Link href={s.ctaHref} className="btn-gold rounded-lg">{s.cta} <ArrowRight className="h-4 w-4" /></Link>
                <Link href={s.cta2Href}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--accent)]/40 text-white/80 hover:border-[var(--accent)] hover:text-white text-sm font-semibold transition-all"
                >
                  {s.cta2}
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="flex items-center gap-8"
              >
                {s.stats.map((st, i) => (
                  <div key={i}>
                    <p className="font-bold text-2xl sm:text-3xl" style={{ color: 'var(--accent)', fontFamily: 'Manrope, sans-serif', fontWeight: 800, letterSpacing: '-0.01em' }}>{st.v}</p>
                    <p className="text-white/40 text-xs mt-0.5" style={{ letterSpacing: '0.05em' }}>{st.l}</p>
                  </div>
                ))}
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide controls */}
      {SLIDES.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0 z-20">
          <div className="container flex items-center justify-between">
            <div className="flex gap-2">
              {SLIDES.map((_, i) => (
                <button key={i} onClick={() => setCur(i)}
                  className={cn('h-1.5 rounded-full transition-all duration-300', i === cur ? 'w-8 bg-[var(--accent)]' : 'w-4 bg-white/25 hover:bg-white/45')} />
              ))}
            </div>
            <div className="flex gap-2">
              {[{ fn: () => setCur(c => (c - 1 + SLIDES.length) % SLIDES.length), Icon: ChevronLeft },
                { fn: () => setCur(c => (c + 1) % SLIDES.length), Icon: ChevronRight }].map(({ fn, Icon }, i) => (
                <button key={i} onClick={fn}
                  className="w-9 h-9 rounded-lg border border-white/15 text-white/55 hover:bg-white/10 hover:text-white flex items-center justify-center transition-all">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Trust strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/8 bg-black/10 backdrop-blur-sm hidden sm:block">
        <div className="container py-3 flex items-center justify-center gap-8">
          {TRUST.map(t => (
            <div key={t.text} className="flex items-center gap-2 text-white/50 text-xs font-medium">
              <t.icon className="h-3.5 w-3.5 text-[var(--accent)]" /> {t.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
