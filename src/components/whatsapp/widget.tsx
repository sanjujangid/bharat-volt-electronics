'use client'

import { useState, useEffect } from 'react'
import { X, Send, Phone, MessageCircle, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? '919800000000'
const BUSINESS_NAME = 'Bharat Volt Support'
const BUSINESS_HOURS = 'Mon–Sat, 9 AM – 7 PM'

const QUICK_MESSAGES = [
  { label: 'Product inquiry',  text: 'Hi! I would like to know more about your products and pricing.' },
  { label: 'Installation help', text: 'Hi! I need help with installation and setup for my purchased product.' },
  { label: 'Get a quote',      text: 'Hi! Please share a quote for [Product Name] including delivery and installation.' },
  { label: 'After-sales support', text: 'Hi! I need after-sales support for my Bharat Volt product.' },
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning!'
  if (h < 17) return 'Good afternoon!'
  return 'Good evening!'
}

function isBusinessHours() {
  const now = new Date()
  const day = now.getDay()   // 0=Sun, 6=Sat
  const hr  = now.getHours()
  return day >= 1 && day <= 6 && hr >= 9 && hr < 19
}

function openWhatsApp(text: string) {
  const encoded = encodeURIComponent(text)
  const isMobile = /iPhone|Android/i.test(navigator.userAgent)
  const url = isMobile
    ? `whatsapp://send?phone=${WA_NUMBER}&text=${encoded}`
    : `https://web.whatsapp.com/send?phone=${WA_NUMBER}&text=${encoded}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

interface WhatsAppWidgetProps {
  /** Pre-fill a product-specific message */
  productContext?: string
}

export function WhatsAppWidget({ productContext }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState('')
  const [pulse, setPulse] = useState(false)
  const online = isBusinessHours()

  // Pulse the button after 8s to catch attention
  useEffect(() => {
    const t = setTimeout(() => setPulse(true), 8000)
    const t2 = setTimeout(() => setPulse(false), 11000)
    return () => { clearTimeout(t); clearTimeout(t2) }
  }, [])

  const sendCustom = () => {
    if (!custom.trim()) return
    openWhatsApp(custom)
    setCustom('')
    setOpen(false)
  }

  return (
    <>
      {/* Chat Panel */}
      {open && (
        <div className="padding-[16px] fixed bottom-24 right-5 z-[60] w-80 sm:w-[340px] shadow-2xl rounded-2xl overflow-hidden animate-fadeUp border border-white/10">
          {/* Header */}
          <div className="bg-[#128C7E] px-4 py-4 flex items-start gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg shrink-0">
                BV
              </div>
              <span className={cn(
                'absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#128C7E]',
                online ? 'bg-green-400' : 'bg-gray-400'
              )} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold text-sm">{BUSINESS_NAME}</div>
              <div className="text-white/70 text-xs mt-0.5">
                {online ? '● Online now — typically replies in minutes' : `● Back at 9 AM · ${BUSINESS_HOURS}`}
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white mt-0.5 transition-colors">
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Body */}
          <div className="bg-[#ECE5DD] px-4 py-4 space-y-3 max-h-72 overflow-y-auto">
            {/* Bot bubble */}
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-[#128C7E] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                BV
              </div>
              <div className="bg-white rounded-2xl rounded-tl-none px-3.5 py-2.5 max-w-[85%] shadow-sm">
                <p className="text-[#111] text-sm leading-relaxed">
                  {getGreeting()} 👋 Welcome to <strong>Bharat Volt</strong>!
                </p>
                {productContext && (
                  <p className="text-[#333] text-xs mt-1.5 bg-[#f0f0f0] rounded-lg px-2 py-1">
                    📦 Re: {productContext}
                  </p>
                )}
                <p className="text-[#333] text-sm mt-1.5">
                  How can we help you today? Pick a topic or type your message below.
                </p>
                <div className="text-[0.6rem] text-[#999] mt-1 text-right">
                  {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>

          {/* Quick replies */}
          <div className="bg-[#ECE5DD] px-3 pb-2 flex flex-wrap gap-1.5">
            {QUICK_MESSAGES.map(qm => (
              <button
                key={qm.label}
                onClick={() => { openWhatsApp(productContext ? `${qm.text}\n\nProduct: ${productContext}` : qm.text); setOpen(false) }}
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-[#128C7E]/30 text-[#128C7E] font-medium hover:bg-[#128C7E] hover:text-white transition-all"
              >
                {qm.label}
              </button>
            ))}
          </div>

          {/* Custom input */}
          <div className="bg-[#F0F0F0] px-3 py-3 flex gap-2 items-center">
            <input
              type="text"
              value={custom}
              onChange={e => setCustom(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendCustom()}
              placeholder="Type a message..."
              className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-[#111] placeholder:text-[#999] outline-none border-none focus:ring-2 focus:ring-[#128C7E]/30"
            />
            <button
              onClick={sendCustom}
              disabled={!custom.trim()}
              className="w-9 h-9 rounded-full bg-[#128C7E] flex items-center justify-center text-white disabled:opacity-40 hover:bg-[#0e7a6e] transition-colors shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => setOpen(v => !v)}
        className={cn(
          'fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 rounded-full shadow-2xl transition-all duration-300',
          open
            ? 'bg-[#128C7E] text-white px-4 py-3'
            : 'bg-[#25D366] text-white px-4 py-3.5 hover:scale-105',
          pulse && !open && 'animate-[pulse-ring_1.5s_ease-out_3]'
        )}
        aria-label="Chat on WhatsApp"
      >
        {open
          ? <><ChevronDown className="h-5 w-5" /><span className="text-sm font-semibold">Close</span></>
          : (
            <>
              {/* WhatsApp SVG icon */}
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.878L.057 23.5l5.803-1.437A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.816 9.816 0 01-5.003-1.372l-.361-.214-3.72.921.958-3.595-.236-.371A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
              </svg>
              <span className="text-sm font-bold">Chat with us</span>
              {online && <span className="w-2 h-2 rounded-full bg-white animate-pulse shrink-0" />}
            </>
          )
        }
      </button>
    </>
  )
}

/** Standalone CTA button — use inside product pages */
export function WhatsAppCTA({
  text,
  label = 'Chat on WhatsApp',
  className,
}: {
  text: string
  label?: string
  className?: string
}) {
  return (
    <button
      onClick={() => openWhatsApp(text)}
      className={cn(
        'flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0',
        'bg-[#25D366] shadow-[0_4px_18px_rgba(37,211,102,0.35)]',
        className
      )}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white shrink-0">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.878L.057 23.5l5.803-1.437A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.816 9.816 0 01-5.003-1.372l-.361-.214-3.72.921.958-3.595-.236-.371A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
      </svg>
      {label}
    </button>
  )
}
