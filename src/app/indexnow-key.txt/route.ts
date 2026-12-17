import { readServerEnv } from '@/config/env'

/** The IndexNow key file that Bing and Yandex check before taking our URL list. The key is public by design. */
export function GET() {
  const key = readServerEnv().indexNowKey
  return key ? new Response(key, { headers: { 'content-type': 'text/plain; charset=utf-8' } }) : new Response('Not found', { status: 404 })
}
