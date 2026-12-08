import type { Metadata, Viewport } from 'next'
import { Manrope, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { EnquiryProvider } from '@/components/enquiry/enquiry'
import { FloatingEnquire } from '@/components/whatsapp/widget'
import { site } from '@/config/site'
import { themeScript } from '@/lib/theme'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', weight: ['400', '500', '600'], display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-plex-mono', weight: ['400', '500'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Bharat Volt, Jaipur: kitchen chimneys and gas stoves with home fitting',
    template: '%s | Bharat Volt',
  },
  description:
    'Aerixa kitchen chimneys and gas stoves at Bharat Volt, Jhotwara, Jaipur. See prices and specs, then enquire on WhatsApp for stock and fitting.',
  openGraph: { type: 'website', locale: 'en_IN', siteName: site.name },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#0c0c0e', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`dark ${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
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
