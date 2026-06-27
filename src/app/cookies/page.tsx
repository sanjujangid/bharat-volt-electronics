import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Bharat Volt Electronics Cookie Policy — how we use cookies and similar technologies on our website.',
}

const cookieTypes = [
  {
    type: 'Essential Cookies',
    required: true,
    examples: 'Session ID, cart contents, CSRF tokens, login state',
    purpose: 'These cookies are necessary for the website to function. They enable core features such as shopping cart, account login, and secure checkout. You cannot opt out of these.',
  },
  {
    type: 'Analytics Cookies',
    required: false,
    examples: 'Google Analytics, Hotjar, Microsoft Clarity',
    purpose: 'Help us understand how visitors interact with our website — which pages are most visited, where users drop off, and how we can improve the experience. All data is anonymised.',
  },
  {
    type: 'Marketing Cookies',
    required: false,
    examples: 'Google Ads remarketing, Meta Pixel, LinkedIn Insight',
    purpose: 'Used to show relevant advertisements on other websites after you have visited ours. They help us measure ad campaign effectiveness and show personalised offers.',
  },
  {
    type: 'Preference Cookies',
    required: false,
    examples: 'Theme preference (light/dark), language, currency',
    purpose: 'Remember your personal preferences and settings so you don\'t have to re-select them every visit — such as your preferred colour theme or recently viewed products.',
  },
]

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <h1 className="font-display text-display-lg text-white mb-4">Cookie Policy</h1>
          <p className="text-white/70">Last updated: 1 January 2025</p>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-3xl mx-auto space-y-8">

          <div className="card-base p-5 border-l-4 border-[var(--accent)] bg-[var(--accent)]/5">
            <p className="text-sm text-[var(--fg)] leading-relaxed">
              <strong>In short:</strong> We use cookies to make our website work, understand how you use it,
              and (with your consent) show relevant ads. You can control non-essential cookies through your browser settings.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-3">What Are Cookies?</h2>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Cookies are small text files placed on your device when you visit our website. They help us remember
              your preferences, keep you logged in, and understand how you navigate our site. We also use similar
              technologies like local storage and session storage.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-5">Types of Cookies We Use</h2>
            <div className="space-y-4">
              {cookieTypes.map(c => (
                <div key={c.type} className="card-base p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-semibold text-[var(--fg)]">{c.type}</h3>
                    <span className={`shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      c.required
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'bg-[var(--surface-container)] text-[var(--fg-muted)] border border-[var(--border)]'
                    }`}>
                      {c.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-3">{c.purpose}</p>
                  <p className="text-xs text-[var(--fg-muted)]">
                    <strong className="text-[var(--fg)]">Examples:</strong> {c.examples}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-3">Managing Cookies</h2>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-3">
              You can control and manage cookies through your browser settings. Most browsers allow you to:
            </p>
            <ul className="space-y-2 text-sm text-[var(--fg-muted)]">
              {[
                'View and delete existing cookies stored on your device',
                'Block all cookies (note: this may break some site functionality)',
                'Block third-party cookies while allowing first-party cookies',
                'Set preferences per website',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--accent)] shrink-0 mt-0.5">→</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card-base p-5 text-center">
            <p className="text-sm text-[var(--fg-muted)] mb-4">
              Questions about how we use cookies? Contact our privacy team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
