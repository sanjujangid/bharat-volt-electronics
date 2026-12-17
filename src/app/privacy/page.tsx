import type { Metadata } from 'next'
import { PageHeader, Prose, Section } from '@/components/shared/section'
import { site } from '@/config/site'

export const metadata: Metadata = { alternates: { canonical: '/privacy' }, title: 'Privacy', description: 'What Bharat Volt does with the details you send in an enquiry or an application.' }

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy" lead="Last updated 12 December 2026" />
      <Section>
        <Prose>
          <h2>What we collect</h2>
          <p>
            When you send an enquiry, we receive your name, mobile number and anything you add, such as the product, your area and a message. The form sends these to our shop email and opens WhatsApp with the same message.
          </p>
          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry about price, stock, delivery and fitting.</li>
            <li>To arrange delivery, fitting, service or a warranty claim you ask for.</li>
          </ul>
          <p>
            We share your name, number and address only with the technician or service partner who visits you, and only for that visit. We do not sell your details or add you to marketing lists.
          </p>
          <h2 id="applications" className="scroll-mt-16">Applications</h2>
          <p>
            When you apply on our Work with us page, we receive your name, WhatsApp number, city, the work you do, your skills, your experience and any message you add. The form opens WhatsApp with your application and also sends it to our shop email.
          </p>
          <p>
            We use these details only to contact you about working with us. We keep them for up to 12 months, and delete them sooner if you ask us on WhatsApp.
          </p>
          <h2>WhatsApp and Google Maps</h2>
          <p>
            Messages you send on WhatsApp are handled under WhatsApp&apos;s own privacy policy. The map on our contact pages is provided by Google and may set Google cookies when it loads.
          </p>
          <h2>Cookies</h2>
          <p>This site does not use its own tracking or advertising cookies.</p>
          <h2>Your choices</h2>
          <p>
            To have your enquiry details deleted, message us on WhatsApp or write to {site.email}.
          </p>
        </Prose>
      </Section>
    </>
  )
}
