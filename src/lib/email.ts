import { Resend } from 'resend'
import { escapeHtml, type Enquiry } from '@/lib/enquiry/enquiry'

/**
 * Emails a new enquiry to ENQUIRY_EMAIL_TO via Resend.
 * Without RESEND_API_KEY in development it logs that an enquiry arrived
 * (no personal data) and returns true, so the form works locally.
 */
export async function sendEnquiryEmail(e: Enquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_EMAIL_TO
  if (!key || !to) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[enquiry] received (email not configured, nothing sent)')
      return true
    }
    console.error('[enquiry] RESEND_API_KEY or ENQUIRY_EMAIL_TO missing')
    return false
  }

  const rows: [string, string | undefined][] = [
    ['Name', e.name],
    ['Phone', `+91 ${e.phone}`],
    ['Product', e.product],
    ['Area', e.area],
    ['Message', e.message],
  ]
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td>${escapeHtml(v!)}</td></tr>`)
    .join('')}</table>
<p style="font-family:sans-serif;font-size:14px"><a href="https://wa.me/91${e.phone}">Reply on WhatsApp</a></p>`

  try {
    const resend = new Resend(key)
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM ?? 'Bharat Volt <enquiry@bharatvolt.com>',
      to,
      subject: `New enquiry: ${e.product ?? 'General'} (${e.name})`.replace(/\s+/g, ' ').slice(0, 140),
      html,
    })
    if (error) {
      console.error('[enquiry] email failed:', error.name)
      return false
    }
    return true
  } catch (err) {
    console.error('[enquiry] email threw:', err instanceof Error ? err.name : 'unknown')
    return false
  }
}
