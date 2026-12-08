'use client'

import { MessageCircle } from 'lucide-react'
import { useEnquiry } from '@/components/enquiry/enquiry'

/** Floating enquiry button for small screens, where the header button is hidden. */
export function FloatingEnquire() {
  const { open } = useEnquiry()
  return (
    <button
      type="button"
      onClick={() => open()}
      className="fixed bottom-4 right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-float transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.98] sm:hidden"
    >
      <MessageCircle className="size-4" strokeWidth={1.5} /> Enquire
    </button>
  )
}
