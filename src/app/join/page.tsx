import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/shared/section'
import { JoinForm } from '@/components/features/join/join-form'

export const metadata: Metadata = { alternates: { canonical: '/join' },
  title: 'Work with us',
  description: 'RO and appliance technicians, service partners and freelancers: work with Bharat Volt in your city. Apply on WhatsApp.',
}

const LOOKING_FOR = [
  ['RO technicians', 'installation, service and filter changes.'],
  ['Appliance technicians', 'chimneys, hobs, geysers and electrical fittings.'],
  ['Service partners', 'a shop or team that can take visits in its own area.'],
  ['Freelancers', 'paid by the visit, part-time.'],
] as const

const STEPS = [
  'Send the form.',
  'We call you on WhatsApp to talk about your work and your area.',
  'We share the pay and terms. If it fits, you start taking visits near you.',
]

export default function JoinPage() {
  return (
    <>
      <PageHeader
        title="Work with Bharat Volt"
        lead="We are growing across India and looking for RO and appliance technicians, service partners and freelancers in every city"
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_440px] lg:gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl md:text-[28px]">Who we are looking for</h2>
              <ul className="mt-6 divide-y border-y">
                {LOOKING_FOR.map(([who, what]) => (
                  <li key={who} className="py-4 text-soft-foreground">
                    <span className="font-medium text-foreground">{`${who}:`}</span> {what}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-[28px]">How it works</h2>
              <ol className="mt-6 space-y-5">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="font-mono text-sm leading-7 text-primary">{`0${i + 1}`}</span>
                    <p className="text-soft-foreground">{s}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="rounded-2xl border bg-card lg:self-start">
            <JoinForm />
          </div>
        </div>
      </Section>
    </>
  )
}
