const ASK = 'Hi Bharat Volt, do you fit and service RO purifiers in '

/**
 * The WhatsApp question for the city check, or null when no city was typed.
 * The city is capped at 60 characters as people see them (graphemes), so no emoji,
 * joined or not, is split; a lone surrogate is dropped so the link can be encoded.
 */
const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
const LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g

export function cityCheckMessage(input: string): string | null {
  const clean = input.replace(LONE_SURROGATE, '').replace(/\s+/g, ' ').trim()
  const city = Array.from(graphemes.segment(clean), g => g.segment).slice(0, 60).join('').trim()
  return city ? `${ASK}${city}?` : null
}
