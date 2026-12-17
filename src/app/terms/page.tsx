import type { Metadata } from 'next'
import { PageHeader, Prose, Section } from '@/components/shared/section'
import { site } from '@/config/site'

export const metadata: Metadata = { alternates: { canonical: '/terms' }, title: 'Terms', description: 'Terms for using the Bharat Volt website.' }

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms" lead="Last updated 8 December 2026" />
      <Section>
        <Prose>
          <h2>About this site</h2>
          <p>
            This website is run by {site.legalName} (registered office: Vasai-Virar, Maharashtra; store: Jhotwara, Jaipur) to show our products and services. Nothing is sold or paid for on the site itself; purchases are agreed with us directly on WhatsApp, by phone or at the showroom.
          </p>
          <h2>Prices and specifications</h2>
          <ul>
            <li>Prices include GST and are shown in Indian rupees against the manufacturer&apos;s MRP.</li>
            <li>Prices, stock and specifications can change with brand revisions. The price we confirm when you order is the one that applies.</li>
            <li>Product drawings on this site show the configuration (size, burners, finish) and are not exact photographs.</li>
          </ul>
          <h2>Warranty</h2>
          <p>Products carry the manufacturer warranty shown on each product page and on the warranty card supplied with the product.</p>
          <h2>Contact</h2>
          <p>Questions about these terms: {site.email} or {site.phone}.</p>
        </Prose>
      </Section>
    </>
  )
}
