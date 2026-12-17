'use client'

import './globals.css'
import { site } from '@/config/site'
import { themeScript } from '@/lib/theme'

/**
 * Shown when the root layout itself fails, so it brings its own document, styles and theme.
 * Plain links instead of Next's Link: the router may be what broke.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <title>Something went wrong | Bharat Volt</title>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="container-page flex min-h-svh flex-col items-start justify-center gap-6 py-20">
          <h1 className="text-[36px] tracking-[-0.02em]">Something went wrong</h1>
          <p className="max-w-md text-soft-foreground">
            Try again, or call the shop on <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-primary underline underline-offset-2">{site.phone}</a> if it keeps happening.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => retry()} className="h-11 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full reload, the client router may be what failed */}
            <a href="/" className="inline-flex h-11 items-center rounded-full border px-6 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Home</a>
          </div>
        </main>
      </body>
    </html>
  )
}
