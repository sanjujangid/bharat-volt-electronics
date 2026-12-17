import { parseJoin } from '@/domain/join'
import { sendJoinEmail } from '@/server/email'
import { createFormRoute } from '@/server/http/form-route'

/** A partner application from /join, emailed to the shop */
export const POST = createFormRoute({ parse: parseJoin, send: sendJoinEmail, tooMany: 'Too many applications, try again later' })
