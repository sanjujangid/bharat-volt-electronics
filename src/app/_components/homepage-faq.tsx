'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'How long does delivery take in Jaipur?',
    a: 'We offer Same-Day delivery for all orders placed before 4 PM within Jaipur district. Orders placed later are delivered the next working day.'
  },
  {
    q: 'How does the warranty work?',
    a: 'All our products come with a genuine manufacturer warranty (ranging from 1 to 10 years). Since we are an authorized dealer, you can either contact the brand directly or call us—we’ll register the complaint for you.'
  },
  {
    q: 'Do you provide free installation?',
    a: 'Yes, we provide free expert installation for major appliances like Kitchen Chimneys and RO Water Purifiers. Our certified technicians will visit your home within 24 hours of delivery.'
  },
  {
    q: 'Is Cash on Delivery (COD) available?',
    a: 'Yes, we offer Cash on Delivery across Rajasthan. You can inspect the product at the time of delivery before making the payment.'
  },
  {
    q: 'What is your return policy?',
    a: 'We offer a 10-day hassle-free replacement policy if the product is delivered damaged or defective. Simply send us a WhatsApp with a photo, and we will arrange a replacement instantly.'
  }
]

export default function HomepageFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="section-pad bg-[var(--bg)] border-t border-[var(--border)]">
      <div className="container max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="bv-h2 text-[var(--fg)] mb-3">Frequently Asked Questions</h2>
          <p className="text-[var(--fg-muted)] text-sm">Everything you need to know about buying from Bharat Volt.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIdx === i
            return (
              <div key={i} className="card-base overflow-hidden border border-[var(--border)]">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left bg-[var(--surface)] hover:bg-[var(--surface-container-low)] transition-colors"
                >
                  <span className="font-semibold text-[var(--fg)] text-[0.9375rem]">{faq.q}</span>
                  <ChevronDown className={cn('h-4 w-4 text-[var(--fg-muted)] transition-transform duration-300', isOpen && 'rotate-180')} />
                </button>
                <div
                  className={cn('overflow-hidden transition-all duration-300 bg-[var(--surface)]', isOpen ? 'max-h-40 border-t border-[var(--border)]' : 'max-h-0')}
                >
                  <p className="p-5 text-sm text-[var(--fg-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
