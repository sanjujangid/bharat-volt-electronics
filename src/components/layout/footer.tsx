import Link from 'next/link'
import Logo from './logo'
import { NAV } from '@/config/nav'
import { site, addressOneLine, mapsUrl, branchOneLine, branchMapsUrl } from '@/config/site'
import { RegistrationBadges } from '@/components/registration-badges'
import { categories } from '@/content/products'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white/70">
      <div className="container-page grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed">{site.tagline}</p>
        </div>

        <FooterCol title="Site">
          {NAV.map(l => <FooterLink key={l.href} href={l.href}>{l.name}</FooterLink>)}
          <FooterLink href="/faq">FAQ</FooterLink>
          <FooterLink href="/testimonials">Customer stories</FooterLink>
        </FooterCol>

        <FooterCol title="Products">
          {categories.map(c => <FooterLink key={c.slug} href={`/products?category=${c.slug}`}>{c.name}</FooterLink>)}
          <FooterLink href="/warranty">Warranty</FooterLink>
        </FooterCol>

        <FooterCol title="Stores">
          <p className="text-sm font-medium text-white/90">Jaipur</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm leading-relaxed transition-colors hover:text-white">
            {addressOneLine}
          </a>
          {site.hours.map(h => (
            <p key={h.days} className="text-sm">{h.days}: {h.time}</p>
          ))}
          <p className="mt-2 text-sm font-medium text-white/90">Vasai-Virar</p>
          <a href={branchMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm leading-relaxed transition-colors hover:text-white">
            {branchOneLine}, {site.branch.state}
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="mt-2 font-mono text-sm transition-colors hover:text-white">{site.phone}</a>
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-6">
          <RegistrationBadges className="text-white/80" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="mb-1 text-sm font-medium text-white">{title}</p>
      {children}
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-sm transition-colors hover:text-white">{children}</Link>
}
