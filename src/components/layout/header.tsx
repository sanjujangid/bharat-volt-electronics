'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import {
  Search, Menu, X, ChevronDown, Heart, ShoppingBag,
  Zap, Droplets, Sun, Wind, Sparkles, ArrowRight,
  Shield, Truck, Phone, Flame, Package
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/lib/store'
import Logo from './logo'
import { ThemeSwitcher } from '@/components/theme/theme-switcher'

import { SearchAutocomplete } from '@/components/layout/search-autocomplete'
import { CATEGORIES } from '@/lib/data'

const NAV = [
  { name: 'Home',       href: '/' },
  { name: 'Products',   href: '/products' },
  { name: 'Categories', href: '/categories', hasDropdown: true },
  { name: 'About',      href: '/about' },
  { name: 'Compare',    href: '/compare' },
  { name: 'Contact',    href: '/contact' },
]

const ANNOUNCEMENTS = [
  '⚡ Free Installation on orders above ₹9,999',
  '🚚 Free Shipping Pan-India on prepaid orders',
  // '🌟 5-Year Warranty on all Solar systems',
  '📞 Expert Support: 1800-XXX-XXXX (Toll Free)',
]

import CartButton from '@/components/cart/cart-button'
export default function Header() {
  const [scrolled,    setScrolled]   = useState(false)
  const [mobileOpen,  setMobileOpen] = useState(false)
  const [searchOpen,  setSearchOpen] = useState(false)
  const [megaOpen,    setMegaOpen]   = useState(false)
  const [annIdx,      setAnnIdx]     = useState(0)
  const [showAnn,     setShowAnn]    = useState(true)
  const searchRef  = useRef<HTMLInputElement>(null)
  const megaTimer  = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % ANNOUNCEMENTS.length), 4200)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const openMega  = () => { if (megaTimer.current) clearTimeout(megaTimer.current); setMegaOpen(true) }
  const closeMega = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 180) }

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar — Deep Navy background */}
      {showAnn && (
        <div className="bg-[var(--primary)] text-[var(--primary-fg)] text-center py-2 px-4 relative">
          <p className="text-[0.75rem] font-medium animate-fadeIn" key={annIdx}>
            {ANNOUNCEMENTS[annIdx]}
          </p>
          <button onClick={() => setShowAnn(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main nav */}
      <div className={cn('glass-strong transition-shadow duration-300', scrolled && 'shadow-[var(--shadow-md)]')}>
        <div className="container">
          <div className="flex items-center h-18 gap-5">
            {/* Logo */}
            <Link href="/" className="shrink-0 hover:opacity-90 transition-opacity">
              <Logo size="sm" />
            </Link>

            {/* Search — desktop */}
            <div className="flex-1 hidden lg:block max-w-md min-w-[200px]">
              <SearchAutocomplete />
            </div>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {NAV.map(link => (
                link.hasDropdown ? (
                  <div key={link.name} onMouseEnter={openMega} onMouseLeave={closeMega} className="relative">
                    <button className="flex items-center gap-1 px-4 py-2.5 text-[0.9375rem] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] rounded-lg hover:bg-[var(--surface-container)] transition-all">
                      {link.name}
                      <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', megaOpen && 'rotate-180')} />
                    </button>
                    {megaOpen && (
                      <div onMouseEnter={openMega} onMouseLeave={closeMega}
                        className="absolute left-0 top-full mt-2 w-[500px] bg-[var(--popover-bg)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow-xl)] p-5 animate-fadeIn">
                        <p className="bv-label text-[var(--fg-subtle)] mb-3">Browse Categories</p>
                        <div className="grid grid-cols-2 gap-2">
                          {CATEGORIES.map(cat => {
                            const Icon = cat.icon === 'Wind' ? Wind : cat.icon === 'Flame' ? Flame : Package
                            return (
                            <Link key={cat.slug} href={'/categories/' + cat.slug} onClick={() => setMegaOpen(false)}
                              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--surface-container)] transition-colors">
                              <div className="w-10 h-10 rounded-lg bg-[var(--surface-container-low)] group-hover:bg-[var(--bg)] flex items-center justify-center shrink-0 border border-transparent group-hover:border-[var(--border)] transition-all">
                                <Icon className="h-4 w-4 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors" />
                              </div>
                              <div>
                                <h4 className="text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--primary)] transition-colors">{cat.name}</h4>
                                <p className="text-xs text-[var(--fg-muted)] mt-0.5 line-clamp-1">{cat.desc}</p>
                              </div>
                            </Link>
                          )})}
                        </div>
                        <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-[var(--fg-subtle)]">
                            <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> Warranty</span>
                            <span className="flex items-center gap-1"><Truck className="h-3 w-3" /> Free Ship</span>
                          </div>
                          <Link href="/categories" className="text-xs font-semibold text-[var(--accent)] flex items-center gap-1 hover:underline">
                            All categories <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={link.name} href={link.href}
                    className="px-4 py-2.5 text-[0.9375rem] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] rounded-lg hover:bg-[var(--surface-container)] transition-all">
                    {link.name}
                  </Link>
                )
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 ml-auto xl:ml-0">
              <button onClick={() => setSearchOpen(v => !v)} className="lg:hidden inline-flex btn-ghost rounded-lg p-2">
                <Search className="h-5 w-5" />
              </button>
              <ThemeSwitcher />
              <Link href="/wishlist" className="btn-ghost inline-flex rounded-lg p-2 hidden sm:flex" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
              </Link>
              <CartButton />
              <button onClick={() => setMobileOpen(v => !v)} className="xl:hidden inline-flex btn-ghost rounded-lg p-2">
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile search */}
          {searchOpen && (
            <div className="md:hidden pb-3 animate-fadeIn">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
                <input ref={searchRef} type="search" placeholder="Search products…"
                  className="w-full !pl-10 pr-4 py-3 bv-input" style={{ borderRadius: '8px' }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden glass-strong border-b border-[var(--glass-border)] shadow-[var(--shadow-lg)] animate-fadeIn">
          <div className="container py-4 space-y-1">
            {NAV.map(link => (
              <Link key={link.name} href={link.href} onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-lg text-[var(--fg)] hover:bg-[var(--surface-container-low)] font-medium transition-colors">
                {link.name}
                <ArrowRight className="h-4 w-4 text-[var(--fg-subtle)]" />
              </Link>
            ))}
            <div className="pt-3 border-t border-[var(--border)]">
              <a href="tel:1800XXXXXXX"
                className="flex items-center gap-2 px-4 py-3 text-sm text-[var(--fg-muted)]">
                <Phone className="h-4 w-4" /> 1800-XXX-XXXX (Toll Free)
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
