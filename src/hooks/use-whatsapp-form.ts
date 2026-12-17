'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { ParseResult } from '../domain/parse-result.ts'
import { whatsappUrl } from '../lib/whatsapp.ts'
import { site } from '../config/site.ts'

/** The first field in page order that has an error, so a failed send can focus it */
export const firstError = <K extends string>(order: readonly K[], errors: Record<string, string>): K | undefined =>
  order.find(k => errors[k])

type Options<F, D> = {
  initial: F
  /** The same parser the API uses, so the browser and the server agree */
  parse: (fields: F) => ParseResult<D>
  /** Where a copy is posted for the shop inbox */
  endpoint: string
  /** The WhatsApp text built from the clean data */
  message: (data: D) => string
  /** Fields that can fail, in page order */
  order: readonly (keyof F & string)[]
}

/**
 * State and submit for a form that is sent on WhatsApp.
 * Submit: check the fields, focus the first error, post a copy (keepalive, never
 * delays WhatsApp), open WhatsApp with the message, then show the done panel and move focus to it.
 */
export function useWhatsAppForm<F extends Record<string, unknown>, D>({ initial, parse, endpoint, message, order }: Options<F, D>) {
  const [fields, setFields] = useState<F>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // the submit button leaves with the form: move focus to the confirmation
  useEffect(() => { if (sentUrl) doneRef.current?.focus() }, [sentUrl])

  function update<K extends keyof F>(k: K, v: F[K]) {
    setFields(prev => ({ ...prev, [k]: v }))
    if (errors[k as string]) setErrors(prev => ({ ...prev, [k]: '' }))
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const r = parse(fields)
    if (!r.ok) {
      if (r.spam) return
      const errs = r.errors ?? {}
      setErrors(errs)
      const first = firstError(order, errs)
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // WhatsApp is the main channel: the emailed copy is best effort and survives the tab switch
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields),
      keepalive: true,
    }).catch(() => console.warn('[form] copy not sent'))
    const url = whatsappUrl(site.whatsapp, message(r.data))
    window.open(url, '_blank', 'noopener,noreferrer')
    setSentUrl(url)
  }

  return { fields, update, errors, sentUrl, doneRef, submit }
}
