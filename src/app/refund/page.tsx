import { Metadata } from 'next'
import { IndianRupee, Clock, CreditCard, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Bharat Volt Electronics Refund Policy — how and when refunds are processed.',
}

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero text-white section-pad-sm">
        <div className="container text-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent)]/15 flex items-center justify-center mx-auto mb-5">
            <IndianRupee className="h-8 w-8 text-[var(--accent)]" />
          </div>
          <h1 className="font-display text-display-lg text-white mb-4">Refund Policy</h1>
          <p className="text-white/70 text-lg max-w-lg mx-auto">Transparent, fair, and fast refunds — always.</p>
        </div>
      </div>

      <div className="container section-pad">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Refund timelines */}
          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-5">Refund Timelines</h2>
            <div className="space-y-3">
              {[
                { method: 'UPI / Net Banking', timeline: '3–5 Business Days', icon: Clock },
                { method: 'Debit / Credit Cards', timeline: '5–7 Business Days', icon: CreditCard },
                { method: 'Cash on Delivery', timeline: '7–10 Business Days (NEFT)', icon: IndianRupee },
                { method: 'Wallet / PayU / Razorpay', timeline: '2–3 Business Days', icon: Clock },
              ].map(r => (
                <div key={r.method} className="card-base p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center shrink-0">
                    <r.icon className="h-5 w-5 text-[var(--accent)]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[var(--fg)] text-sm">{r.method}</div>
                  </div>
                  <div className="badge-gold">{r.timeline}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-6 border-l-4 border-amber-400 bg-amber-50/50 dark:bg-amber-950/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[var(--fg)] mb-1">Important Note</div>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                  Refund timelines begin after we receive and inspect the returned product. Shipping charges are non-refundable unless the return is due to a defective or incorrect product sent by us.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--fg)] mb-4">When Are Refunds Issued?</h2>
            <div className="space-y-3 text-sm text-[var(--fg-muted)]">
              {[
                'Product returned within 10 days in original, unused condition',
                'Order cancelled before dispatch (instant refund)',
                'Product received was defective, damaged, or incorrect',
                'Delivery failed and product returned to warehouse',
                'Order cancelled due to stock unavailability on our end',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-6 text-center">
            <p className="text-[var(--fg-muted)] text-sm mb-4">Questions about your refund?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-[var(--shadow-md)]">
                Contact Support
              </Link>
              <Link href="/faq" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-2)] text-[var(--fg)] font-semibold text-sm hover:border-[var(--accent)] transition-all">
                Read FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
