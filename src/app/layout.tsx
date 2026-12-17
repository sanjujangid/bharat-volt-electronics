import type { Metadata, Viewport } from 'next'
import { Manrope, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { EnquiryProvider } from '@/components/features/enquiry/enquiry'
import { FloatingEnquire } from '@/components/features/enquiry/floating-enquire'
import { site } from '@/config/site'
import { THEME_COLORS, themeScript } from '@/lib/theme'
import { businessJsonLd } from '@/domain/seo'
import { readServerEnv } from '@/config/env'
import { JsonLd } from '@/components/shared/json-ld'

const env = readServerEnv()

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', weight: ['400', '500', '600'], display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-plex-mono', weight: ['400', '500'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Bharat Volt: RO water purifiers to buy or rent, RO service, Aerixa kitchen appliances',
    template: '%s | Bharat Volt',
  },
  description:
    'RO water purifiers to buy or rent from ₹399 a month, RO service plans for every brand, and Aerixa kitchen appliances, fitted and serviced at home. Ask the price on WhatsApp.',
  openGraph: { type: 'website', locale: 'en_IN', siteName: site.name },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  // set in the host's env once Search Console and Bing Webmaster Tools give the codes
  verification: {
    ...(env.googleVerification && { google: env.googleVerification }),
    ...(env.bingVerification && { other: { 'msvalidate.01': env.bingVerification } }),
  },
}

// hex, not oklch: some browsers ignore oklch in the theme-color meta. Values are --background per theme.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLORS.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLORS.dark },
  ],
  width: 'device-width',
  initialScale: 1,
  // lets env(safe-area-inset-*) report the notch and home indicator
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={businessJsonLd(site.url)} />
        <EnquiryProvider>
          <a
            href="#main"
            className="fixed left-4 top-4 z-50 -translate-y-20 rounded-lg bg-ink px-4 py-2 text-sm text-white focus:translate-y-0"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingEnquire />
        </EnquiryProvider>
      </body>
    </html>
  )
}
