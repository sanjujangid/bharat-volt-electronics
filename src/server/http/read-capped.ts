/**
 * Reads a request body as text, refusing more than `max` bytes. A declared
 * Content-Length over the cap is refused before the body is read; the text is
 * then measured in UTF-8 bytes, not characters.
 */
export async function readCapped(request: Request, max: number): Promise<{ ok: true; raw: string } | { ok: false }> {
  if (Number(request.headers.get('content-length')) > max) return { ok: false }
  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > max) return { ok: false }
  return { ok: true, raw }
}
