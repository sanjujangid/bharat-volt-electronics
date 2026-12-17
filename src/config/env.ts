import { z } from 'zod'

/**
 * Every environment variable the site reads, checked in one place.
 * A bad value fails loudly with the variable's name (never its value, which may be a secret).
 * Blank values count as unset. See .env.example for what each one does.
 */

type Source = Record<string, string | undefined>

const blankToUndefined = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : typeof v === 'string' ? v.trim() : v)
const optional = <T extends z.ZodType>(schema: T) => z.preprocess(blankToUndefined, schema.optional())

const httpUrl = z.url({ protocol: /^https?$/ })

function check<T extends z.ZodType>(schema: T, src: Source): z.infer<T> {
  const r = schema.safeParse(src)
  if (r.success) return r.data
  const names = [...new Set(r.error.issues.map(i => String(i.path[0])))].join(', ')
  throw new Error(`Invalid ${names}: see .env.example`)
}

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optional(httpUrl),
})

/** Values that reach the browser. NEXT_PUBLIC_* vars are inlined at build time. */
export function readPublicEnv(src: Source = { NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL }) {
  const e = check(publicSchema, src)
  return { siteUrl: (e.NEXT_PUBLIC_SITE_URL ?? 'https://bharatvolt.com').replace(/\/+$/, '') }
}

const serverSchema = z.object({
  RESEND_API_KEY: optional(z.string()),
  ENQUIRY_EMAIL_TO: optional(z.email()),
  EMAIL_FROM: optional(z.string()),
  GOOGLE_SITE_VERIFICATION: optional(z.string()),
  BING_SITE_VERIFICATION: optional(z.string()),
  INDEXNOW_KEY: optional(z.string().regex(/^[A-Za-z0-9-]{8,128}$/)),
  NODE_ENV: optional(z.string()),
})

/** Server-only settings: email delivery, search-engine verification, IndexNow. Never import into client code. */
export function readServerEnv(src: Source = process.env) {
  const e = check(serverSchema, src)
  return {
    resendApiKey: e.RESEND_API_KEY,
    enquiryEmailTo: e.ENQUIRY_EMAIL_TO,
    emailFrom: e.EMAIL_FROM ?? 'Bharat Volt <enquiry@bharatvolt.com>',
    googleVerification: e.GOOGLE_SITE_VERIFICATION,
    bingVerification: e.BING_SITE_VERIFICATION,
    indexNowKey: e.INDEXNOW_KEY,
    isProduction: e.NODE_ENV === 'production',
  }
}
