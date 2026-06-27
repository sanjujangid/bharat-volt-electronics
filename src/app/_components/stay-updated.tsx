'use client'

import { useState } from 'react'
import { Mail, CheckCircle, ArrowRight, Tag, Zap, Gift, Bell } from 'lucide-react'

const perks = [
  { icon: Tag, text: 'Exclusive member-only discounts' },
  { icon: Zap, text: 'First access to new product launches' },
  { icon: Gift, text: 'Special festival & seasonal offers' },
  { icon: Bell, text: 'Government subsidy update alerts' },
]

export default function StayUpdated() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1000))
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section className="section-pad relative overflow-hidden" aria-labelledby="newsletter-heading">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />

      <div className="relative z-10 container">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: copy */}
            <div className="text-white">
              <div className="badge-gold mb-5">Newsletter</div>
              <h2 id="newsletter-heading" className="font-display text-display-md text-white mb-4">
                Stay Ahead with<br />
                <span className="text-gradient-gold">Exclusive Offers</span>
              </h2>
              <p className="text-white/70 text-base mb-8 leading-relaxed max-w-md">
                Join 50,000+ smart shoppers who get the best deals, product launches, and expert tips delivered to their inbox.
              </p>
              <ul className="space-y-3">
                {perks.map((p, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                    <div className="w-7 h-7 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center shrink-0">
                      <p.icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                    </div>
                    {p.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form card */}
            <div className="glass-dark rounded-3xl p-8 border border-white/10 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent)]/15 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <div>
                  <div className="text-white font-semibold text-lg leading-tight">Subscribe & Save</div>
                  <div className="text-white/50 text-sm">No spam, unsubscribe anytime</div>
                </div>
              </div>

              {status === 'success' ? (
                <div className="flex flex-col items-center py-6 text-center animate-fadeIn">
                  <CheckCircle className="h-12 w-12 text-green-400 mb-3" />
                  <div className="text-white font-semibold text-lg mb-1">You're subscribed! 🎉</div>
                  <div className="text-white/60 text-sm">Check your inbox for a welcome discount.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/40 text-sm outline-none focus:border-[var(--accent)] transition-colors font-body"
                    />
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="flex-1 bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/40 text-sm outline-none focus:border-[var(--accent)] transition-colors font-body"
                      />
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold text-sm hover:bg-[#b8913f] transition-colors disabled:opacity-60 flex items-center gap-2 shrink-0 shadow-[var(--shadow-gold)]"
                      >
                        {status === 'loading' ? (
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <ArrowRight className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-white/40 text-xs">
                    By subscribing you agree to our Privacy Policy. We never share your data.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
