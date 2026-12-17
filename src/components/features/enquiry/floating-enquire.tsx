'use client'

import { MessageCircle } from 'lucide-react'
import { useEnquiry } from '@/components/features/enquiry/enquiry'

/** Floating enquiry button for small screens, where the header button is hidden: a teal glass pill clear of the home indicator. */
export function FloatingEnquire() {
  const { open } = useEnquiry()
  return (
    <button
      type="button"
      onClick={() => open()}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-30 inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-primary/90 px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.3),var(--shadow-float)] backdrop-blur-md backdrop-saturate-150 transition-[background-color,transform] duration-150 hover:bg-primary active:scale-[0.98] sm:hidden"
    >
      <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" /> Enquire
    </button>
  )
}
