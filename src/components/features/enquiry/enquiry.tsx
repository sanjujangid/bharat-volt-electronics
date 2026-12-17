'use client'

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button, type ButtonProps } from '@/components/ui/button'
import { buildWhatsAppMessage, parseEnquiry, whatsappUrl, type Enquiry } from '@/lib/enquiry/enquiry'
import { products } from '@/content/products'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'

type Ctx = { open: (product?: string) => void }
const EnquiryContext = createContext<Ctx | null>(null)

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used inside <EnquiryProvider>')
  return ctx
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [product, setProduct] = useState<string | undefined>()
  const [formKey, setFormKey] = useState(0)

  const open = useCallback((p?: string) => {
    setProduct(p)
    setFormKey(k => k + 1)
    setOpen(true)
  }, [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetContent className="flex w-full flex-col gap-0 overflow-y-auto p-0 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)] sm:max-w-[440px]">
          <SheetHeader className="space-y-1 border-b px-6 py-5 text-left">
            <SheetTitle className="text-lg font-medium">Send an enquiry</SheetTitle>
            <SheetDescription>
              We reply on WhatsApp with today&apos;s price, stock and fitting date
            </SheetDescription>
          </SheetHeader>
          <EnquiryForm key={formKey} defaultProduct={product} />
        </SheetContent>
      </Sheet>
    </EnquiryContext.Provider>
  )
}

type Fields = { name: string; phone: string; area: string; product: string; message: string; website: string }

export function EnquiryForm({ defaultProduct, className }: { defaultProduct?: string; className?: string }) {
  const id = useId()
  const [f, setF] = useState<Fields>({
    name: '', phone: '', area: '', product: defaultProduct ?? '', message: '', website: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const done = useRef<HTMLDivElement>(null)

  // the submit button leaves with the form: move focus to the confirmation
  useEffect(() => { if (sentUrl) done.current?.focus() }, [sentUrl])

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF(prev => ({ ...prev, [k]: e.target.value }))
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: '' }))
  }

  const preview: Enquiry = {
    name: f.name.trim() || 'your name',
    phone: '',
    product: f.product.trim() || undefined,
    area: f.area.trim() || undefined,
    message: f.message.trim() || undefined,
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const r = parseEnquiry(f)
    if (!r.ok) {
      if (r.spam) return
      const errs = r.errors ?? {}
      setErrors(errs)
      const first = (['name', 'phone'] as const).find(k => errs[k])
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // Record the lead without delaying WhatsApp; keepalive survives navigation
    fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
      keepalive: true,
    }).catch(() => {})
    const url = whatsappUrl(site.whatsapp, buildWhatsAppMessage(r.data))
    window.open(url, '_blank', 'noopener,noreferrer')
    setSentUrl(url)
  }

  if (sentUrl) {
    return (
      <div ref={done} tabIndex={-1} className={cn('flex flex-1 flex-col items-start gap-4 px-6 py-8 outline-none', className)}>
        <span className="grid size-10 place-items-center rounded-full bg-tint text-primary">
          <Check className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="text-lg font-medium">Enquiry sent</p>
          <p className="text-soft-foreground">
            WhatsApp opened in a new tab with your message. Press send there and we will reply during shop hours.
          </p>
        </div>
        <Button asChild variant="outline">
          <a href={sentUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
        </Button>
      </div>
    )
  }

  const field = 'h-11 w-full rounded-lg border border-input bg-card px-3 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-ring focus-visible:ring-2 focus-visible:ring-ring/40'

  return (
    <form onSubmit={submit} noValidate className={cn('flex flex-1 flex-col gap-4 px-6 py-6', className)}>
      <Field id={`${id}-name`} label="Name" error={errors.name ? 'Enter your name' : undefined}>
        <input id={`${id}-name`} name="name" autoComplete="name" value={f.name} onChange={set('name')} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} />
      </Field>
      <Field id={`${id}-phone`} label="Mobile number" error={errors.phone ? 'Enter a 10-digit mobile number' : undefined}>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98290 12345…" value={f.phone} onChange={set('phone')} className={cn(field, 'font-mono tabular')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} />
      </Field>
      <Field id={`${id}-product`} label="Product" hint="Optional">
        <input id={`${id}-product`} name="product" autoComplete="off" list={`${id}-products`} value={f.product} onChange={set('product')} className={field} />
        <datalist id={`${id}-products`}>
          {products.map(p => <option key={p.slug} value={p.name} />)}
        </datalist>
      </Field>
      <Field id={`${id}-area`} label="Area or city" hint="Optional">
        <input id={`${id}-area`} name="area" autoComplete="address-level2" placeholder="Locality, city…" value={f.area} onChange={set('area')} className={field} />
      </Field>
      <Field id={`${id}-message`} label="Message" hint="Optional">
        <textarea id={`${id}-message`} name="message" rows={3} value={f.message} onChange={set('message')} className={cn(field, 'h-auto py-2.5')} />
      </Field>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} className="hidden" name="website" />

      <div className="rounded-xl bg-secondary p-3">
        <p className="mb-2 text-xs text-muted-foreground">Message preview</p>
        <p className="whitespace-pre-line rounded-lg rounded-tr-sm bg-card px-3 py-2 text-sm leading-relaxed shadow-xs">
          {buildWhatsAppMessage(preview)}
        </p>
      </div>

      <Button type="submit" size="lg" className="mt-auto w-full">
        <MessageCircle strokeWidth={1.5} aria-hidden="true" /> Send on WhatsApp
      </Button>
      <p className="text-xs text-muted-foreground">
        Your name and number are used only to reply to this enquiry.
      </p>
    </form>
  )
}

export function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium">
        {label}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

export function EnquireButton({ product, children, ...props }: ButtonProps & { product?: string }) {
  const { open } = useEnquiry()
  return (
    <Button type="button" onClick={() => open(product)} {...props}>
      {children ?? <><MessageCircle strokeWidth={1.5} aria-hidden="true" /> Enquire</>}
    </Button>
  )
}
