import { z } from 'zod'

/** Indian mobile: 10 digits starting 6–9, optionally prefixed by +91 / 91 / 0. */
export function normalizePhone(input: string): string | null {
  let digits = input.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().transform(v => (v ? v : undefined))

const schema = z.object({
  name: z.string().trim().min(2).max(60),
  phone: z.string().max(20).transform((v, ctx) => {
    const n = normalizePhone(v)
    if (!n) ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit mobile number' })
    return n ?? ''
  }),
  area: optionalText(80),
  product: optionalText(120),
  message: optionalText(500),
  website: z.string().optional(), // honeypot, must stay empty
})

export type Enquiry = {
  name: string
  phone: string
  area?: string
  product?: string
  message?: string
}

export type ParseResult =
  | { ok: true; data: Enquiry }
  | { ok: false; spam?: boolean; errors?: Record<string, string> }

export function parseEnquiry(input: unknown): ParseResult {
  // a filled honeypot is spam whatever else is sent, so a bot never sees field errors
  if (input && typeof input === 'object' && (input as { website?: unknown }).website) return { ok: false, spam: true }
  const r = schema.safeParse(input)
  if (!r.success) {
    const errors: Record<string, string> = {}
    for (const issue of r.error.issues) {
      const key = String(issue.path[0] ?? 'form')
      errors[key] ??= issue.message
    }
    return { ok: false, errors }
  }
  const { website, ...rest } = r.data
  if (website) return { ok: false, spam: true }
  const data: Enquiry = { name: rest.name, phone: rest.phone }
  if (rest.area) data.area = rest.area
  if (rest.product) data.product = rest.product
  if (rest.message) data.message = rest.message
  return { ok: true, data }
}

export function buildWhatsAppMessage(e: Enquiry): string {
  const parts = [`Hi Bharat Volt, I am ${e.name}.`]
  parts.push(e.product ? `I am interested in ${e.product}.` : 'I would like to know more about your products.')
  if (e.area) parts.push(`Area: ${e.area}.`)
  const line = parts.join(' ')
  return e.message ? `${line}\n${e.message}` : line
}

export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
