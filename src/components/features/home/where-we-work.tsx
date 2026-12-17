'use client'

import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/shared/section'
import { whatsappUrl } from '@/lib/whatsapp'
import { cityCheckMessage } from '@/domain/coverage'
import { site, coverageList, mapsUrl, branchMapsUrl } from '@/config/site'

/** Home: where technicians work today, a WhatsApp check for any other city, and a way in for technicians */
export function WhereWeWork() {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [city, setCity] = useState('')
  const [error, setError] = useState(false)

  function check(e: React.FormEvent) {
    e.preventDefault()
    const message = cityCheckMessage(city)
    if (!message) {
      setError(true)
      field.current?.focus()
      return
    }
    // Opens WhatsApp only; nothing goes to our server
    window.open(whatsappUrl(site.whatsapp, message), '_blank', 'noopener,noreferrer')
  }

  return (
    <Section id="where-we-work" className="pt-0 md:pt-0">
      <div className="grid gap-10 rounded-2xl border bg-card p-6 md:p-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="max-w-xl space-y-3">
          <h2 className="text-[28px] md:text-[34px]">Started in Jaipur. Growing across India.</h2>
          <p className="text-[17px] text-soft-foreground">
            {`Our technicians fit and service purifiers and kitchen appliances in ${coverageList} today, and we are adding technicians in more cities.`}
          </p>
        </div>

        <div className="space-y-6">
          <form onSubmit={check} noValidate className="space-y-2">
            <label htmlFor={`${id}-city`} className="sr-only">Your city</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                ref={field}
                id={`${id}-city`}
                autoComplete="address-level2"
                placeholder="Pune…"
                value={city}
                onChange={e => { setCity(e.target.value); if (error) setError(false) }}
                aria-invalid={error}
                aria-describedby={error ? `${id}-city-error` : undefined}
                className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
              <Button type="submit" size="lg" className="shrink-0">
                <MessageCircle strokeWidth={1.5} aria-hidden="true" /> Check on WhatsApp
              </Button>
            </div>
            {error && <p id={`${id}-city-error`} className="text-xs text-destructive">Enter your city</p>}
            <p className="text-sm text-soft-foreground">We tell you before you pay whether a technician can reach you.</p>
          </form>

          <p className="text-sm text-soft-foreground">
            Stores:{' '}
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2 hover:text-primary">Jhotwara, Jaipur</a>
            {' · '}
            <a href={branchMapsUrl} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2 hover:text-primary">Vasai-Virar</a>
          </p>

          <p className="border-t pt-6 text-sm text-soft-foreground">
            Technician or service partner in your city?{' '}
            <Link href="/join" className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-2">
              Work with us <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>
    </Section>
  )
}
