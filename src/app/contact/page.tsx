import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/section'
import { VisitCard } from '@/components/blocks'
import { EnquiryForm } from '@/components/enquiry/enquiry'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Visit Bharat Volt at Nangal Puliya, Jhotwara, Jaipur, or in Vasai-Virar, Maharashtra, or send an enquiry on WhatsApp.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" lead="Send an enquiry and we reply on WhatsApp, or visit us in Jhotwara, Jaipur or Vasai-Virar." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <VisitCard />
          <div className="rounded-2xl border bg-card">
            <div className="border-b px-6 py-5">
              <h2 className="text-lg">Send an enquiry</h2>
              <p className="text-sm text-soft-foreground">Opens WhatsApp with your message ready to send</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </Section>
    </>
  )
}
