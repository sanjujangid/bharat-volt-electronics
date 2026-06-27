'use client'
import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle2, Package, Truck, Clock, Phone, MessageCircle, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
const WA = process.env.NEXT_PUBLIC_WA_NUMBER ?? '919800000000'
export default function OrderedPage() {
  const [ref] = useState(() => 'BV' + Date.now().toString().slice(-7))
  const estDate = new Date(Date.now() + 5*24*60*60*1000).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})
  const STEPS = [
    {n:1,label:'Order Received',    desc:'Your enquiry is confirmed',            done:true,  active:false},
    {n:2,label:'Team Contacts You', desc:'We call/WhatsApp within 2 hours',      done:false, active:true},
    {n:3,label:'Payment & Confirm', desc:'Secure payment link sent',             done:false, active:false},
    {n:4,label:'Delivered & Installed',desc:'Expert installation at doorstep',   done:false, active:false},
  ]
  return (
    <div className="min-h-screen bg-[var(--surface-container-low)] py-12 px-4">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="h-10 w-10 text-emerald-500" />
          </div>
          <h1 className="bv-h2 text-[var(--fg)] mb-2">Enquiry Sent!</h1>
          <p className="text-[var(--fg-muted)] text-[0.9375rem] leading-relaxed max-w-sm mx-auto">Your order enquiry is confirmed. Our team will contact you within 2 hours.</p>
        </div>
        <div className="card-base p-6 mb-5">
          <div className="grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="bv-label text-[var(--fg-subtle)] mb-1.5">Reference ID</p>
              <p className="font-bold text-xl text-[var(--primary)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>{ref}</p>
            </div>
            <div>
              <p className="bv-label text-[var(--fg-subtle)] mb-1.5">Est. Delivery</p>
              <p className="font-bold text-base text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:700}}>{estDate}</p>
            </div>
          </div>
        </div>
        <div className="card-base p-6 mb-5">
          <h2 className="font-bold text-base text-[var(--fg)] mb-5" style={{fontFamily:'Manrope,sans-serif',fontWeight:700}}>What Happens Next</h2>
          <div className="space-y-4">
            {STEPS.map((step,i)=>(
              <div key={step.n} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    step.done?'bg-emerald-500 text-white':step.active?'bg-[var(--primary)] text-[var(--accent)] ring-4 ring-[var(--accent)]/20':'bg-[var(--surface-container)] text-[var(--fg-subtle)]')}>
                    {step.done?<CheckCircle2 className="h-4 w-4"/>:step.n}
                  </div>
                  {i<STEPS.length-1&&<div className={cn('w-px mt-1 mb-1 min-h-[24px]',step.done?'bg-emerald-300':'bg-[var(--border)]')}/>}
                </div>
                <div className="pb-4">
                  <p className={cn('font-semibold text-sm',step.done||step.active?'text-[var(--fg)]':'text-[var(--fg-muted)]')} style={{fontFamily:'Manrope,sans-serif',fontWeight:step.active?700:600}}>
                    {step.label}
                    {step.active&&<span className="ml-2 text-[0.6rem] bg-[var(--accent)]/15 text-[#8B6914] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-[var(--accent)]/25">In Progress</span>}
                  </p>
                  <p className="text-xs text-[var(--fg-subtle)] mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[{icon:Clock,text:'Called within 2 hours'},{icon:Package,text:'No payment now'},{icon:Truck,text:'Free installation'}].map(t=>(
            <div key={t.text} className="card-base p-3.5 text-center">
              <t.icon className="h-5 w-5 mx-auto mb-1.5" style={{color:'var(--accent)'}} strokeWidth={1.75}/>
              <p className="text-xs text-[var(--fg-muted)] leading-snug font-medium">{t.text}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/products" className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[#0d1c32] transition-all" style={{letterSpacing:'0.02em',boxShadow:'0 4px 16px rgba(10,25,47,0.28)'}}>
            <Package className="h-4 w-4"/>Browse More Products
          </Link>
          <a href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi! I just placed an enquiry (Ref: '+ref+'). I have a question.')}`} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg font-semibold text-sm text-white transition-all" style={{background:'#25D366',boxShadow:'0 2px 12px rgba(37,211,102,0.3)',letterSpacing:'0.02em'}}>
            <MessageCircle className="h-4 w-4"/>Chat on WhatsApp
          </a>
        </div>
        <div className="text-center mt-5">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
            <Home className="h-4 w-4"/>Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
