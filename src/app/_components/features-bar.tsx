'use client'

import { Shield, Truck, Headphones, Award, Clock, Leaf, CreditCard, RotateCcw } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Warranty Protection',
    description: 'Up to 5-year comprehensive warranty on all products',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Free Rajasthan delivery on orders above ₹999',
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: 'Technical assistance 9AM–7PM',
  },
  {
    icon: Award,
    title: 'Certified Quality',
    description: 'ISI & BEE certified products only',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Delivered in 3–5 business days across Rajasthan',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: '5-star rated energy-efficient products',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'UPI, EMI, Cards & COD accepted',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '10-day hassle-free return policy',
  },
]

const marqueeItems = [
  '✦ Free Installation on Chimneys & Purifiers',
  // '✦ 30% Govt. Subsidy on Solar',
  '✦ EMI Starting ₹299/month',
  '✦ 100+ Happy Customers',
  '✦ ISO 9001 Certified Quality',
  '✦ Rajasthan Delivery',
  '✦ Expert Technical Support',
  '✦ Genuine Products Only',
]

export default function FeaturesBar() {
  return (
    <div>
      {/* Marquee trust strip */}
      <div className="bg-[var(--primary)] overflow-hidden py-2.5 border-y border-[var(--primary-light)]">
        <div className="flex animate-marquee whitespace-nowrap gap-0">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 px-6 text-[var(--accent)] text-[0.8125rem] font-semibold tracking-wide">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 divide-x divide-[var(--border)]">
            {features.map((f, i) => (
              <div
                key={i}
                className="group flex flex-col items-center text-center gap-2 px-4 py-5 hover:bg-[var(--surface-container-low)] transition-colors cursor-default"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--surface-container)] group-hover:bg-[var(--accent)]/10 flex items-center justify-center transition-colors shrink-0">
                  <f.icon className="h-4.5 w-4.5 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[var(--fg)] leading-snug">{f.title}</div>
                  <div className="text-[0.7rem] text-[var(--fg-muted)] mt-0.5 leading-snug hidden lg:block">{f.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
