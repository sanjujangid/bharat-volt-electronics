'use client'

import { useId } from 'react'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, inputClass } from '@/components/shared/form-field'
import { SentPanel } from '@/components/shared/sent-panel'
import { useWhatsAppForm } from '@/hooks/use-whatsapp-form'
import { EXPERIENCE, ROLES, SKILLS, buildJoinMessage, parseJoin, type Application } from '@/domain/join'
import { cn } from '@/lib/utils'

type Fields = {
  name: string
  phone: string
  city: string
  role: string
  skills: (typeof SKILLS)[number][]
  experience: string
  message: string
  website: string
}

/** The fields that can fail, in page order: a failed send focuses the first one */
const ORDER = ['name', 'phone', 'city', 'role'] as const

export function JoinForm({ className }: { className?: string }) {
  const id = useId()
  const { fields: f, update, errors, sentUrl, doneRef, submit } = useWhatsAppForm<Fields, Application>({
    initial: { name: '', phone: '', city: '', role: '', skills: [], experience: '', message: '', website: '' },
    parse: parseJoin,
    endpoint: '/api/join',
    message: buildJoinMessage,
    order: ORDER,
  })

  if (sentUrl) {
    return <SentPanel ref={doneRef} url={sentUrl} text="WhatsApp opened in a new tab with your application. Press send there and we will call you." className={className} />
  }

  const choice = 'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-input bg-card px-3 py-2 text-[15px] transition-colors has-checked:border-primary has-checked:bg-tint has-focus-visible:border-ring'
  const box = 'size-4 shrink-0 accent-primary'

  return (
    <form onSubmit={submit} noValidate className={cn('flex flex-col gap-5 px-6 py-6', className)}>
      <Field id={`${id}-name`} label="Name" error={errors.name ? 'Enter your name' : undefined}>
        <input id={`${id}-name`} name="name" autoComplete="name" maxLength={60} value={f.name} onChange={e => update('name', e.target.value)} className={inputClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} />
      </Field>
      <Field id={`${id}-phone`} label="WhatsApp number" error={errors.phone ? 'Enter a 10-digit mobile number' : undefined}>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98290 12345…" maxLength={20} value={f.phone} onChange={e => update('phone', e.target.value)} className={cn(inputClass, 'font-mono tabular')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} />
      </Field>
      <Field id={`${id}-city`} label="City" error={errors.city ? 'Enter your city' : undefined}>
        <input id={`${id}-city`} name="city" autoComplete="address-level2" maxLength={60} value={f.city} onChange={e => update('city', e.target.value)} className={inputClass} aria-invalid={!!errors.city} aria-describedby={errors.city ? `${id}-city-error` : undefined} />
      </Field>

      <Choices legend="I am a" error={errors.role ? 'Choose what you do' : undefined}>
        {ROLES.map(r => (
          <label key={r} className={choice}>
            <input type="radio" name="role" value={r} checked={f.role === r} onChange={() => update('role', r)} className={box} />
            {r}
          </label>
        ))}
      </Choices>
      <Choices legend="Skills" hint="Choose any">
        {SKILLS.map(s => (
          <label key={s} className={choice}>
            <input
              type="checkbox"
              name="skills"
              value={s}
              checked={f.skills.includes(s)}
              // toggle s, keeping the SKILLS order for the message
              onChange={() => update('skills', SKILLS.filter(x => (x === s) !== f.skills.includes(x)))}
              className={box}
            />
            {s}
          </label>
        ))}
      </Choices>
      <Choices legend="Years of experience" hint="Optional">
        {EXPERIENCE.map(x => (
          <label key={x} className={choice}>
            <input type="radio" name="experience" value={x} checked={f.experience === x} onChange={() => update('experience', x)} className={box} />
            {x}
          </label>
        ))}
      </Choices>

      <Field id={`${id}-message`} label="Message" hint="Optional">
        <textarea id={`${id}-message`} name="message" rows={3} maxLength={500} value={f.message} onChange={e => update('message', e.target.value)} className={cn(inputClass, 'h-auto py-2.5')} />
      </Field>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={e => update('website', e.target.value)} className="hidden" name="website" />

      <Button type="submit" size="lg" className="w-full">
        <MessageCircle strokeWidth={1.5} aria-hidden="true" /> Send on WhatsApp
      </Button>
      <p className="text-xs text-muted-foreground">
        We use these details only to contact you about working with us.{' '}
        <Link href="/privacy#applications" className="text-primary underline underline-offset-2">Privacy</Link>
      </p>
    </form>
  )
}

/** A group of radios or checkboxes under one legend, laid out like Field */
function Choices({ legend, hint, error, children }: { legend: string; hint?: string; error?: string; children: React.ReactNode }) {
  const errorId = useId()
  return (
    <fieldset className="min-w-0" aria-describedby={error ? errorId : undefined}>
      <legend className="flex w-full items-baseline justify-between text-sm font-medium">
        {legend}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </legend>
      <div className="mt-1.5 flex flex-wrap gap-2">{children}</div>
      {error && <p id={errorId} className="mt-1.5 text-xs text-destructive">{error}</p>}
    </fieldset>
  )
}
