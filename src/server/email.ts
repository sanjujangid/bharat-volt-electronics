import { Resend } from 'resend'
import { readServerEnv } from '../config/env.ts'
import type { Enquiry } from '../domain/enquiry.ts'
import { escapeHtml } from '../lib/html.ts'
import { experienceText, joinSubject, type Application } from '../domain/join.ts'

/**
 * Emails a form to ENQUIRY_EMAIL_TO via Resend, as a table of the given rows.
 * Without RESEND_API_KEY in development it logs that the form arrived
 * (no personal data) and returns true, so the forms work locally.
 * No log line carries personal data.
 */
/** The email body: a table of the filled rows (values escaped, line breaks kept) and a WhatsApp reply link */
export function emailHtml(rows: [string, string | undefined][], phone: string): string {
  return `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`)
    .join('')}</table>
<p style="font-family:sans-serif;font-size:14px"><a href="https://wa.me/91${phone}">Reply on WhatsApp</a></p>`
}

async function send(tag: string, subject: string, rows: [string, string | undefined][], phone: string): Promise<boolean> {
  const env = readServerEnv()
  const key = env.resendApiKey
  const to = env.enquiryEmailTo
  if (!key || !to) {
    if (!env.isProduction) {
      console.info(`${tag} received (email not configured, nothing sent)`)
      return true
    }
    console.error(`${tag} RESEND_API_KEY or ENQUIRY_EMAIL_TO missing`)
    return false
  }

  const html = emailHtml(rows, phone)

  try {
    const resend = new Resend(key)
    const { error } = await resend.emails.send({
      from: env.emailFrom,
      to,
      subject,
      html,
    })
    if (error) {
      console.error(`${tag} email failed:`, error.name)
      return false
    }
    return true
  } catch (err) {
    console.error(`${tag} email threw:`, err instanceof Error ? err.name : 'unknown')
    return false
  }
}

/** A new enquiry from the enquiry form */
export async function sendEnquiryEmail(e: Enquiry): Promise<boolean> {
  return send(
    '[enquiry]',
    `New enquiry: ${e.product ?? 'General'} (${e.name})`.replace(/\s+/g, ' ').slice(0, 140),
    [
      ['Name', e.name],
      ['Phone', `+91 ${e.phone}`],
      ['Product', e.product],
      ['Area', e.area],
      ['Message', e.message],
    ],
    e.phone,
  )
}

/** A partner application from /join */
export async function sendJoinEmail(a: Application): Promise<boolean> {
  return send(
    '[join]',
    joinSubject(a),
    [
      ['Name', a.name],
      ['Phone', `+91 ${a.phone}`],
      ['City', a.city],
      ['Role', a.role],
      ['Skills', a.skills.join(', ')],
      ['Experience', a.experience && experienceText(a.experience)],
      ['Message', a.message],
    ],
    a.phone,
  )
}
