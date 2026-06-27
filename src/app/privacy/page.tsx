import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Bharat Volt Electronics Privacy Policy — how we collect, use, and protect your personal data.',
}

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us when you create an account, place an order, contact support, or subscribe to our newsletter. This includes: name, email address, phone number, delivery address, payment information (processed securely via third-party gateways — we never store card numbers), and order history.

We also automatically collect certain information when you use our website: IP address, browser type, pages visited, time spent on pages, and device information. We use cookies and similar tracking technologies to enhance your experience.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to: process and fulfill your orders; send order confirmations, shipping updates, and receipts; provide customer support; send promotional communications (with your consent); improve our website and services; prevent fraud and ensure security; comply with legal obligations; and personalize your shopping experience.`,
  },
  {
    title: '3. Information Sharing',
    content: `We do not sell, trade, or rent your personal information to third parties. We share information with: trusted service providers (payment processors, delivery partners, installation teams) who assist in our operations, bound by confidentiality agreements; government authorities when required by law; and business partners only with your explicit consent.`,
  },
  {
    title: '4. Data Security',
    content: `We implement industry-standard security measures including 256-bit SSL encryption, PCI-DSS compliant payment processing, regular security audits, and restricted employee access to personal data. However, no method of transmission over the Internet is 100% secure, and we encourage you to use strong, unique passwords.`,
  },
  {
    title: '5. Your Rights',
    content: `Under applicable Indian privacy laws, you have the right to: access your personal data; correct inaccurate data; request deletion of your data (subject to legal obligations); withdraw consent for marketing communications at any time; and lodge a complaint with the relevant authority.

To exercise any of these rights, contact us at privacy@bharatvolt.com.`,
  },
  {
    title: '6. Cookies',
    content: `We use essential cookies (required for website functionality), analytics cookies (to understand how visitors use our site), and marketing cookies (to show relevant advertisements). You can manage cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.`,
  },
  {
    title: '7. Contact Us',
    content: `For privacy-related questions or concerns, contact our Data Protection Officer at: privacy@bharatvolt.com or write to: Bharat Volt Electronics Pvt. Ltd., Data Protection Officer, Jaipur, Rajasthan - 302001, India.`,
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <h1 className="font-display text-display-lg text-white mb-4">Privacy Policy</h1>
          <p className="text-white/70">Last updated: 1 January 2025 · Effective: 1 January 2025</p>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-3xl mx-auto">
          <div className="card-base p-6 mb-6 border-l-4 border-[var(--accent)] bg-[var(--accent)]/5">
            <p className="text-sm text-[var(--fg)] leading-relaxed">
              <strong>Summary:</strong> Bharat Volt Electronics is committed to protecting your privacy. We collect only what we need to serve you, never sell your data, and give you full control over your information.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map(s => (
              <div key={s.title}>
                <h2 className="font-display text-xl text-[var(--fg)] mb-3">{s.title}</h2>
                <div className="text-sm text-[var(--fg-muted)] leading-relaxed whitespace-pre-line">{s.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
