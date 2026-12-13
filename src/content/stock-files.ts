/**
 * Build-time check, server only: every colour marked "real" in stock.json has its photo under public/.
 * Called from the product page's generateStaticParams, so a missing photo fails `next build`.
 */
export function missingColourImages(
  list: { slug: string; colours?: { label: string; image?: string }[] }[],
  exists: (path: string) => boolean,
): string[] {
  const missing: string[] = []
  for (const p of list)
    for (const c of p.colours ?? [])
      if (c.image && !exists(`public${c.image}`)) missing.push(`stock.json: ${p.slug} "${c.label}" is "real" but public${c.image} is missing`)
  return missing
}
