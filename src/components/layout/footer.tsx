'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Zap, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import Logo from './logo'

const LINKS = {
  Products: [
    { l: 'Kitchen Chimneys', h: '/categories/chimneys' },
    { l: 'RO Purifiers',     h: '/categories/ro' },
    { l: 'Air Coolers',      h: '/categories/coolers' },
    { l: 'Ceiling Fans',     h: '/categories/fans' },
  ],
  Services: [
    { l: 'RO Installation',  h: 'https://wa.me/919876543210' },
    { l: 'Cooler Repair',    h: 'https://wa.me/919876543210' },
    { l: 'Chimney Cleaning', h: 'https://wa.me/919876543210' },
    { l: 'Electrical Setup', h: 'https://wa.me/919876543210' },
  ],
  'Quick Links': [
    { l: 'About Us',         h: '/about' },
    { l: 'Track Order',      h: '/orders' },
    { l: 'Warranty',         h: '/warranty' },
    { l: 'Privacy Policy',   h: '/privacy' },
  ],
}

const SOCIAL = [
  { Icon: Facebook,  h: 'https://facebook.com/bharatvolt',  label: 'Facebook' },
  { Icon: Instagram, h: 'https://instagram.com/bharatvolt', label: 'Instagram' },
  { Icon: Twitter,   h: 'https://twitter.com/bharatvolt',   label: 'Twitter' },
  { Icon: Youtube,   h: 'https://youtube.com/@bharatvolt',  label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-[var(--primary-fg)] border-t border-[var(--border)]">
      {/* Main footer */}
      <div className="container py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand col — 2 cols on lg */}
          <div className="col-span-2 space-y-5">
            <Logo size="sm" variant="light" />
            <p className="text-sm leading-relaxed text-[var(--primary-fg)]/80" style={{ maxWidth: '280px' }}>
              Your trusted local electronics showroom in Jaipur. Real products, honest prices, and expert installation services.
            </p>
            {/* Contact */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm text-[var(--primary-fg)]/70">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
                +91 98765 43210 (Call / WhatsApp)
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[var(--primary-fg)]/70 max-w-[280px]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)] mt-0.5" strokeWidth={1.75} />
                <span className="leading-relaxed">123, Main Market Road,<br/>Near Clock Tower, Vaishali Nagar,<br/>Jaipur, Rajasthan 302021</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 pt-1">
              {SOCIAL.map(({ Icon, h, label }) => (
                <a key={label} href={h} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:opacity-80 bg-[var(--accent-muted)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h4 className="text-[var(--primary-fg)] text-sm font-bold tracking-wide" style={{ fontFamily: 'Manrope, sans-serif' }}>{title}</h4>
              <ul className="space-y-3">
                {links.map(({ l, h }) => (
                  <li key={l}>
                    <Link href={h}
                      className="text-[0.9375rem] transition-colors hover:text-[var(--accent)] text-[var(--primary-fg)]/70">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--glass-border)] bg-[var(--footer-bg)] pb-24">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--footer-fg)]">
            © {new Date().getFullYear()} Bharat Volt Electronics Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {/* Payment badges */}
            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD'].map(b => (
              <span key={b} className="text-[0.65rem] font-bold px-2 py-0.5 rounded bg-[var(--primary-light)]/10 text-[var(--footer-fg)]"
                style={{ letterSpacing: '0.05em' }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
