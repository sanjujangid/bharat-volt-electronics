import { z } from 'zod'
import { normalizePhone } from '../enquiry/enquiry.ts'

export const ROLES = ['RO technician', 'Appliance technician', 'Service partner', 'Freelancer'] as const
export const SKILLS = ['RO', 'Chimney', 'Hob', 'Geyser', 'Electrical', 'Cooler'] as const
/** Years of experience. The dashes are en dashes. */
export const EXPERIENCE = ['Under 1', '1–3', '3–5', '5+'] as const

export type Application = {
  name: string
  phone: string
  city: string
  role: (typeof ROLES)[number]
  skills: (typeof SKILLS)[number][]
  experience?: (typeof EXPERIENCE)[number]
  message?: string
}

const schema = z.object({
  name: z.string().trim().min(2).max(60),
  phone: z.string().max(20).transform((v, ctx) => {
    const n = normalizePhone(v)
    if (!n) ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit mobile number' })
    return n ?? ''
  }),
  city: z.string().trim().min(2).max(60),
  role: z.enum(ROLES),
  skills: z.array(z.enum(SKILLS)).max(6).optional(),
  experience: z.enum(EXPERIENCE).or(z.literal('')).optional(),
  message: z.string().trim().max(500).optional(),
  website: z.string().optional(), // honeypot, must stay empty
})

/** Validates a partner application. Unknown fields are dropped; a filled honeypot is flagged as spam. */
export function parseJoin(input: unknown): { ok: true; data: Application } | { ok: false; spam?: boolean; errors?: Record<string, string> } {
  // a filled honeypot is spam whatever else is sent, so a bot never sees field errors
  if (input && typeof input === 'object' && (input as { website?: unknown }).website) return { ok: false, spam: true }
  const r = schema.safeParse(input)
  if (!r.success) {
    const errors: Record<string, string> = {}
    for (const issue of r.error.issues) errors[String(issue.path[0] ?? 'form')] ??= issue.message
    return { ok: false, errors }
  }
  const { website, skills, experience, message, ...rest } = r.data
  if (website) return { ok: false, spam: true }
  const data: Application = { ...rest, skills: [...new Set(skills ?? [])] }
  if (experience) data.experience = experience
  if (message) data.message = message
  return { ok: true, data }
}

/** "under 1 year", "3–5 years" */
export const experienceText = (e: NonNullable<Application['experience']>): string =>
  e === 'Under 1' ? 'under 1 year' : `${e} years`

/** The WhatsApp text. No phone line: WhatsApp shows the sender. */
export function buildJoinMessage(a: Application): string {
  const lines = ['Hi Bharat Volt, I would like to work with you.', `Name: ${a.name}`, `City: ${a.city}`, `I am a: ${a.role}`]
  if (a.skills.length) lines.push(`Skills: ${a.skills.join(', ')}`)
  if (a.experience) lines.push(`Experience: ${experienceText(a.experience)}`)
  if (a.message) lines.push(a.message)
  return lines.join('\n')
}

export const joinSubject = (a: Application): string =>
  `Partner application: ${a.role}, ${a.city}`.replace(/\s+/g, ' ').slice(0, 140)
