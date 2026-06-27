'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Package, ShoppingCart, Users, Tag, Star, Settings,
  BarChart3, FileText, LogOut, Menu, X, Bell, Search, Zap,
  Palette, Globe, CreditCard, Truck, Mail, TrendingUp, Eye,
  Image, Download, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeSwitcher } from '@/components/theme/theme-switcher'

const NAV_GROUPS = [
  {
    label: 'Main',
    items: [
      { label: 'Dashboard',     href: '/admin',              icon: LayoutDashboard },
      { label: 'Analytics',     href: '/admin/analytics',    icon: BarChart3 },
      { label: 'Reports',       href: '/admin/reports',      icon: FileText },
    ],
  },
  {
    label: 'Catalogue',
    items: [
      { label: 'Products',      href: '/admin/products',     icon: Package },
      { label: 'Categories',    href: '/admin/categories',   icon: Tag },
      { label: 'Reviews',       href: '/admin/reviews',      icon: Star },
      { label: 'Coupons',       href: '/admin/coupons',      icon: TrendingUp },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { label: 'Orders',        href: '/admin/orders',       icon: ShoppingCart },
      { label: 'Customers',     href: '/admin/customers',    icon: Users },
      { label: 'Import/Export', href: '/admin/imports',      icon: Download },
    ],
  },
  {
    label: 'Content & UI',
    items: [
      { label: 'UI Builder',    href: '/admin/ui',               icon: Palette },
      { label: 'Hero Banners',  href: '/admin/content/hero',     icon: Zap },
      { label: 'Homepage',      href: '/admin/content/home',     icon: Globe },
      { label: 'Media Library', href: '/admin/media',            icon: Image },
    ],
  },
  {
    label: 'Settings',
    items: [
      { label: 'General',       href: '/admin/settings/site',    icon: Settings },
      { label: 'Payments',      href: '/admin/settings/pay',     icon: CreditCard },
      { label: 'Shipping',      href: '/admin/settings/ship',    icon: Truck },
      { label: 'SEO',           href: '/admin/settings/seo',     icon: Globe },
      { label: 'Notifications', href: '/admin/settings/notify',  icon: Mail },
    ],
  },
]

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const isActive = (href: string) => href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside className={cn(
        'fixed left-0 top-0 bottom-0 z-40 w-64 flex flex-col border-r border-[var(--border)] shadow-2xl transition-transform duration-300',
        'bg-[var(--primary)]',
        'lg:translate-x-0', open ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo area */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
          <Link href="/" target="_blank" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)]/15 flex items-center justify-center">
              <Zap className="h-4 w-4 text-[var(--accent)]" />
            </div>
            <div>
              <div className="font-bold text-sm text-white leading-none" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>Bharat Volt</div>
              <div className="text-[0.55rem] text-[var(--accent)] font-bold tracking-widest uppercase mt-0.5">Admin Panel</div>
            </div>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-white/50 transition-colors"><X className="h-4 w-4" /></button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {NAV_GROUPS.map(group => (
            <div key={group.label}>
              <div className="px-2 mb-1.5 text-[0.6rem] font-bold text-white/30 uppercase tracking-[0.12em]">{group.label}</div>
              <div className="space-y-0.5">
                {group.items.map(item => (
                  <Link key={item.href} href={item.href} onClick={onClose}
                    className={cn('flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[0.9375rem] font-medium transition-all group',
                      isActive(item.href) ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'text-white/55 hover:bg-white/8 hover:text-white/90')}>
                    <item.icon className={cn('h-4 w-4 shrink-0', isActive(item.href) ? 'text-[var(--accent)]' : 'text-white/40 group-hover:text-white/70')} strokeWidth={1.75} />
                    {item.label}
                    {isActive(item.href) && <ChevronRight className="h-3.5 w-3.5 ml-auto text-[var(--accent)]/60" />}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-white/10 space-y-1 shrink-0">
          <Link href="/" target="_blank" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-white/55 hover:bg-white/8 hover:text-white/90 transition-all group">
            <Eye className="h-4 w-4 shrink-0 text-white/40" strokeWidth={1.75} /> View Store
          </Link>
          <button onClick={async () => { await fetch('/api/admin/auth', { method: 'DELETE' }); window.location.href = '/admin-login' }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-white/55 hover:bg-red-500/15 hover:text-red-400 transition-all">
            <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [adminUser, setAdminUser] = useState<{ name: string; role: string } | null>(null)
  const pathname = usePathname()

  useEffect(() => { setSidebarOpen(false) }, [pathname])

  useEffect(() => {
    // Verify session
    fetch('/api/admin/me')
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized')
        return res.json()
      })
      .then(data => {
        if (data.user) setAdminUser(data.user)
      })
      .catch(() => {
        window.location.href = '/admin-login'
      })
  }, [])

  const currentItem = NAV_GROUPS.flatMap(g => g.items).find(i =>
    i.href === '/admin' ? pathname === '/admin' : pathname.startsWith(i.href)
  )

  if (!adminUser) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]"><span className="w-8 h-8 border-4 border-[var(--border)] border-t-[var(--accent)] rounded-full animate-spin" /></div>
  }

  const initials = adminUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[var(--header-bg)] backdrop-blur-xl border-b border-[var(--border)] h-16 flex items-center justify-between px-4 lg:px-6"
          style={{ boxShadow: '0 1px 0 var(--border)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-[var(--surface-container)] text-[var(--fg)] transition-colors">
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{currentItem?.label ?? 'Admin'}</div>
              <div className="text-xs text-[var(--fg-subtle)]">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--surface-container-low)] border border-[var(--border)] text-[var(--fg-subtle)] cursor-pointer hover:border-[var(--primary)] transition-colors">
              <Search className="h-3.5 w-3.5" />
              <span className="text-xs">Quick search…</span>
              <kbd className="text-[0.6rem] bg-[var(--border)] px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
            </div>
            <div className="relative">
              <button className="p-2 rounded-lg hover:bg-[var(--surface-container)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[var(--bg)]" />
              </button>
            </div>
            <ThemeSwitcher />
            <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center text-[var(--accent)] text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity" title={`${adminUser.name} (${adminUser.role})`}>
              {initials}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
