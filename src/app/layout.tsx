import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { WhatsAppWidget } from '@/components/whatsapp/widget'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300','400','500','600','700'],
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300','400','500','600','700'],
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bharatvolt.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bharat Volt — Premium Electronics & Home Appliances',
    template: '%s | Bharat Volt',
  },
  description:
    'Bharat Volt offers premium kitchen chimneys, water purifiers, smart gadgets, LED lighting and more. Free installation & multi-year warranty.',
  keywords: ['electronics India','kitchen chimney','RO water purifier','smart home','LED lighting','Bharat Volt'],
  authors: [{ name: 'Bharat Volt', url: siteUrl }],
  creator: 'Bharat Volt',
  openGraph: {
    type: 'website', locale: 'en_IN', url: siteUrl,
    siteName: 'Bharat Volt',
    title: 'Bharat Volt — Premium Electronics & Home Appliances',
    description: 'Shop premium home electronics with free installation and expert support.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Bharat Volt', description: 'Premium electronics for every Indian home.' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#FFFFFF' }, { media: '(prefers-color-scheme: dark)', color: '#0F172A' }],
  width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false
}

// FOUC prevention — runs before React hydration
const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('bv-theme');
    var def = (window.__BV_DEFAULT_THEME__) || 'light';
    var t = stored || def;
    var resolved = t === 'auto'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : t;
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.style.colorScheme = resolved;
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const defaultTheme = (process.env.NEXT_PUBLIC_DEFAULT_THEME as 'light' | 'dark' | 'auto') ?? 'light'

  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        {/* FOUC prevention — must be first script, before any CSS loads */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <ThemeProvider defaultTheme={defaultTheme}>
          <a
            href="#main"
            className="fixed top-4 left-4 z-[999] -translate-y-24 focus:translate-y-0 transition-all duration-200 btn-gold"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppWidget />
        </ThemeProvider>
      </body>
    </html>
  )
}
