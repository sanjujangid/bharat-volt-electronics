import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Bharat Volt Electronics Terms of Service — rules and conditions for using our website and services.',
}

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing or using the Bharat Volt Electronics website (bharatvolt.com) and related services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our services.' },
  { title: '2. Use of Services', content: 'You agree to use our services only for lawful purposes. You must not misuse our services by introducing malicious code, attempting unauthorized access, or using the service to transmit spam or harmful content. We reserve the right to suspend accounts that violate these terms.' },
  { title: '3. Product Information & Pricing', content: 'We make every effort to display accurate product descriptions, images, and pricing. However, we cannot guarantee that all information is error-free. In case of a pricing error, we will contact you before processing your order. We reserve the right to correct errors and cancel orders placed at incorrect prices.' },
  { title: '4. Orders & Payment', content: 'By placing an order, you warrant that you are at least 18 years of age and legally capable of entering into binding contracts. All orders are subject to availability and acceptance. Payment must be received before dispatch. We accept UPI, cards, net banking, and cash on delivery.' },
  { title: '5. Shipping & Delivery', content: 'Delivery times are estimates and not guaranteed. We are not responsible for delays caused by force majeure, courier issues, or incorrect addresses. Risk of loss transfers to you upon delivery. Free shipping applies to orders above ₹999 per our current policy.' },
  { title: '6. Returns & Refunds', content: 'Please refer to our Returns Policy for details on returns, exchanges, and refunds. Certain products may be non-returnable as specified on the product page.' },
  { title: '7. Intellectual Property', content: 'All content on this website — including text, images, logos, and software — is the property of Bharat Volt Electronics or its licensors. You may not reproduce, distribute, or create derivative works without express written permission.' },
  { title: '8. Limitation of Liability', content: 'To the maximum extent permitted by law, Bharat Volt Electronics shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services or products. Our total liability shall not exceed the amount paid for the specific order in question.' },
  { title: '9. Governing Law', content: 'These terms are governed by the laws of India, specifically applicable to the state of Rajasthan. Any disputes shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.' },
  { title: '10. Changes to Terms', content: 'We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the revised terms.' },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <h1 className="font-display text-display-lg text-white mb-4">Terms of Service</h1>
          <p className="text-white/70">Last updated: 1 January 2025</p>
        </div>
      </div>
      <div className="container section-pad">
        <div className="max-w-3xl mx-auto space-y-8">
          {sections.map(s => (
            <div key={s.title}>
              <h2 className="font-display text-xl text-[var(--fg)] mb-3">{s.title}</h2>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
