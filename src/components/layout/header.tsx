'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, Phone } from 'lucide-react'
import Logo from './logo'
import { EnquireButton } from '@/components/features/enquiry/enquiry'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'
import { MENU, NAV } from '@/config/nav'
import { shouldCloseOnDrag, useBackToClose } from '@/hooks/use-back-to-close'
import { ThemeRadios, ThemeToggle } from './theme-toggle'


export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const markNavigating = useBackToClose(menuOpen, () => setMenuOpen(false))
  const drag = useRef<{ x0: number; x: number; t: number; v: number } | null>(null)

  // swipe right to close (touch and pen only); touch-action: pan-y keeps vertical scrolling native
  const swipe = {
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') drag.current = { x0: e.clientX, x: e.clientX, t: e.timeStamp, v: 0 }
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      const d = drag.current
      if (!d) return
      const dt = e.timeStamp - d.t
      if (dt > 0) d.v = ((e.clientX - d.x) / dt) * 1000
      d.x = e.clientX
      d.t = e.timeStamp
      e.currentTarget.style.transform = `translateX(${Math.max(0, e.clientX - d.x0)}px)`
    },
    onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
      const d = drag.current
      drag.current = null
      e.currentTarget.style.transform = ''
      // a finger that stopped before lifting is not a flick
      const v = d && e.timeStamp - d.t > 50 ? 0 : d?.v ?? 0
      if (d && shouldCloseOnDrag(e.clientX - d.x0, v)) setMenuOpen(false)
    },
    onPointerCancel: (e: React.PointerEvent<HTMLDivElement>) => {
      drag.current = null
      e.currentTarget.style.transform = ''
    },
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-background/90 backdrop-blur-sm transition-colors duration-200',
        scrolled ? 'border-border' : 'border-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center gap-8">
        <Link href="/" aria-label="BharatVolt Electronics, home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map(l => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={cn(
                'whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors duration-150',
                isActive(l.href) ? 'text-foreground' : 'text-soft-foreground hover:text-foreground',
              )}
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={`tel:${site.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-2 whitespace-nowrap px-2 font-mono text-sm text-soft-foreground transition-colors hover:text-foreground xl:inline-flex"
          >
            <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" /> {site.phone}
          </a>
          <ThemeToggle />
          <EnquireButton size="sm" className="hidden sm:inline-flex" />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] touch-pan-y overflow-y-auto p-0 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)]" {...swipe}>
              <SheetTitle className="border-b px-5 py-4 text-base font-medium">Menu</SheetTitle>
              <nav className="flex flex-col p-2" aria-label="Mobile">
                {MENU.map(l => (
                  <Link
                    key={l.href}
                    href={l.href}
                    replace
                    onClick={() => { markNavigating(); setMenuOpen(false) }}
                    className="flex min-h-12 items-center rounded-md px-3 text-[15px] text-soft-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {l.name}
                  </Link>
                ))}
              </nav>
              <div className="border-t p-4">
                <ThemeRadios />
              </div>
              <div className="space-y-2 border-t p-4">
                <EnquireButton className="min-h-12 w-full" onClickCapture={() => setMenuOpen(false)} />
                <Button asChild variant="outline" className="min-h-12 w-full">
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone strokeWidth={1.5} aria-hidden="true" /> Call the shop</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
