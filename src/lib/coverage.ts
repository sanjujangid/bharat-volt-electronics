const ASK = 'Hi Bharat Volt, do you fit and service RO purifiers in '

/**
 * The WhatsApp question for the city check, or null when no city was typed.
 * The city is capped at 60 code points, so an emoji is never split in two.
 */
export function cityCheckMessage(input: string): string | null {
  const city = Array.from(input.replace(/\s+/g, ' ').trim()).slice(0, 60).join('').trim()
  return city ? `${ASK}${city}?` : null
}
