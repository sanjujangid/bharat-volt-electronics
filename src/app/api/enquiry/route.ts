import { parseEnquiry } from '@/domain/enquiry'
import { sendEnquiryEmail } from '@/server/email'
import { createFormRoute } from '@/server/http/form-route'

/** The enquiry form's copy for the shop inbox; WhatsApp is the customer's main channel */
export const POST = createFormRoute({ parse: parseEnquiry, send: sendEnquiryEmail, tooMany: 'Too many enquiries, try again later' })
