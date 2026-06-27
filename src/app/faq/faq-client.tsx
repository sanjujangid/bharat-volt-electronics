'use client'
import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
const FAQS = [
  { cat:'Ordering', q:'Do I need to create an account to order?', a:'No. Just provide your name, phone number, and delivery address. Our team contacts you to confirm everything — no passwords, no signups.' },
  { cat:'Ordering', q:'How soon will I hear from you after enquiring?', a:'Our team calls or WhatsApps you within 2 business hours during working days (Mon–Sat, 9AM–7PM).' },
  { cat:'Ordering', q:'What payment methods do you accept?', a:'UPI, Debit/Credit Cards, Net Banking, Cash on Delivery (COD), and EMI. We also send secure Razorpay payment links via WhatsApp.' },
  { cat:'Ordering', q:'Is there a minimum order value?', a:'No minimum for most products. COD is available for orders up to Rs 50,000. Free shipping on orders above Rs 999.' },
  { cat:'Delivery', q:'Is installation really free?', a:'Yes — professional installation is included at no extra charge for kitchen chimneys and RO water purifiers across India.' },
  { cat:'Delivery', q:'How long does delivery take?', a:'3–5 business days for most cities. Same-day delivery available in Jaipur for orders placed before 12 PM.' },
  { cat:'Products', q:'Are all products genuine and under warranty?', a:'Yes. Every product is sourced directly from authorized brand distributors with manufacturer warranty. All come in original, tamper-proof packaging.' },
  // { cat:'Products', q:'Do you help with the PM Surya Ghar solar subsidy?', a:'Yes. We handle the entire subsidy application process for you at no extra cost — eligibility check, document collection, and submission.' },
  { cat:'Returns', q:'What is your return policy?', a:'10-day no-questions return policy for most products. Products must be unused and in original packaging. Installation charges may apply for returns after installation.' },
  { cat:'Returns', q:'How do I claim a warranty?', a:'Contact us on WhatsApp or call our toll-free number. We coordinate with the brand on your behalf and arrange pickup/service at your doorstep.' },
]
const CATS = ['All', ...Array.from(new Set(FAQS.map(f=>f.cat)))]
export default function FaqClient() {
  const [search,setSearch] = useState('')
  const [cat,setCat] = useState('All')
  const [open,setOpen] = useState<number|null>(null)
  const filtered = FAQS.filter(f=>(cat==='All'||f.cat===cat)&&(!search||f.q.toLowerCase().includes(search.toLowerCase())||f.a.toLowerCase().includes(search.toLowerCase())))
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero py-16">
        <div className="container text-center">
          <p className="bv-label text-[var(--accent)] mb-3">FAQ</p>
          <h1 className="bv-h1 text-white mb-3">Frequently Asked Questions</h1>
          <p className="text-white/60 text-lg max-w-lg mx-auto mb-7">Quick answers to the most common questions about ordering, delivery, and products.</p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--fg-subtle)]"/>
            <input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search questions…"
              className="w-full pl-12 pr-4 py-3.5 text-sm bv-input bg-white rounded-xl" style={{borderRadius:'12px'}}/>
          </div>
        </div>
      </div>
      <div className="container py-10 max-w-3xl">
        <div className="flex flex-wrap gap-2 mb-8">
          {CATS.map(c=>(
            <button key={c} onClick={()=>setCat(c)}
              className={cn('px-4 py-2 rounded-lg text-sm font-semibold border transition-all',
                cat===c?'bg-[var(--primary)] text-white border-[var(--primary)]':'bg-[var(--card-bg)] text-[var(--fg-muted)] border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)]')}>
              {c}
            </button>
          ))}
        </div>
        {filtered.length===0?(
          <div className="text-center py-12 text-[var(--fg-muted)]">No questions match your search.</div>
        ):(
          <div className="space-y-2">
            {filtered.map((f,i)=>(
              <div key={i} className="card-base overflow-hidden">
                <button onClick={()=>setOpen(open===i?null:i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--surface-container-low)] transition-colors">
                  <div>
                    <span className="bv-label text-[var(--accent)] mr-2">{f.cat}</span>
                    <span className="font-semibold text-sm text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{f.q}</span>
                  </div>
                  <ChevronDown className={cn('h-5 w-5 text-[var(--fg-subtle)] shrink-0 transition-transform',open===i&&'rotate-180')}/>
                </button>
                {open===i&&(
                  <div className="px-5 pb-5 border-t border-[var(--border)]">
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed pt-4">{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
