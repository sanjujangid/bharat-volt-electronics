import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, Prose, Section } from '@/components/shared/section'
import { CtaBand } from '@/components/shared/cta-band'
import { categories, products } from '@/content/products'

export const metadata: Metadata = { alternates: { canonical: '/warranty' },
  title: 'Warranty',
  description: 'Warranty on Aerixa appliances and RO purifiers sold by Bharat Volt, and how to make a claim.',
}

export default function WarrantyPage() {
  return (
    <>
      <PageHeader
        title="Warranty"
        lead="Aerixa products carry the warranty printed on Aerixa's warranty card, and we confirm the term for your model when you buy. If something goes wrong, contact us and we register the claim for you."
      />
      <Section>
        <div className="space-y-12">
          {categories.map(c => (
            <div key={c.slug}>
              <h2 className="mb-4 text-xl">{c.name}</h2>
              <div className="overflow-x-auto rounded-xl border bg-card">
                <table className="w-full text-left text-[15px]">
                  <thead className="text-sm text-soft-foreground">
                    <tr className="border-b">
                      <th className="px-5 py-3 font-medium">Model</th>
                      <th className="px-5 py-3 font-medium">Covered by</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.filter(p => p.category === c.slug).map(p => (
                      <tr key={p.slug} className="border-t first:border-t-0">
                        <td className="px-5 py-3">
                          <Link href={`/products/${p.slug}`} className="hover:text-primary">{p.name}</Link>
                        </td>
                        <td className="px-5 py-3 font-mono text-sm">{p.brand === 'Aerixa' ? 'Aerixa warranty card' : '1 year comprehensive, through Bharat Volt'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <Prose>
            <h2>How to claim</h2>
            <ul>
              <li>Message us on WhatsApp with the product name, purchase date and a photo or short video of the problem.</li>
              <li>We register the complaint with the brand and share the reference number with you.</li>
              <li>The brand or our technician visits to inspect and repair or replace as the warranty allows.</li>
            </ul>
            <h2>What warranty does not cover</h2>
            <ul>
              <li>Physical damage, misuse or damage from faulty house wiring.</li>
              <li>Consumable parts such as filters and glass breakage from impact.</li>
            </ul>
            <p>The brand&apos;s warranty card is the final reference for terms on each product.</p>
          </Prose>
        </div>
      </Section>
      <CtaBand title="Problem with a product" lead="Send the details on WhatsApp and we take it from there" />
    </>
  )
}
