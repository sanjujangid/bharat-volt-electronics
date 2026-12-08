'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Phone } from 'lucide-react'
import Logo from './logo'
import { EnquireButton } from '@/components/enquiry/enquiry'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'
import { NAV } from '@/config/nav'
import { ThemeToggle } from './theme-toggle'


export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
        <Link href="/" aria-label="Bharat Volt home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map(l => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm transition-colors duration-150',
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
            className="hidden items-center gap-2 px-2 font-mono text-sm text-soft-foreground transition-colors hover:text-foreground lg:inline-flex"
          >
            <Phone className="size-4" strokeWidth={1.5} /> {site.phone}
          </a>
          <ThemeToggle />
          <EnquireButton size="sm" className="hidden sm:inline-flex" />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="size-5" strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0">
              <SheetTitle className="border-b px-5 py-4 text-base font-medium">Menu</SheetTitle>
              <nav className="flex flex-col p-2" aria-label="Mobile">
                {[{ name: 'Home', href: '/' }, ...NAV].map(l => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2.5 text-[15px] text-soft-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {l.name}
                  </Link>
                ))}
              </nav>
              <div className="space-y-2 border-t p-4">
                <EnquireButton className="w-full" onClickCapture={() => setMenuOpen(false)} />
                <Button asChild variant="outline" className="w-full">
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone strokeWidth={1.5} /> Call the shop</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
