/** OKLCH parsing and WCAG 2 contrast, used to test the colour tokens in globals.css */

export type Oklch = { l: number; c: number; h: number; a: number }

export function parseOklch(s: string): Oklch {
  const m = s.trim().match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+))?\s*\)$/)
  if (!m) throw new Error(`not an oklch() colour: ${s}`)
  return { l: +m[1], c: +m[2], h: +m[3], a: m[4] === undefined ? 1 : +m[4] }
}

/** Linear sRGB in 0–1, clipped to gamut (Björn Ottosson's OKLab matrices) */
function toLinear({ l, c, h }: Oklch): [number, number, number] {
  const r = (h * Math.PI) / 180
  const a = c * Math.cos(r), b = c * Math.sin(r)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const clip = (v: number) => Math.min(1, Math.max(0, v))
  return [
    clip(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_),
    clip(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_),
    clip(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_),
  ]
}

const encode = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const decode = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)

/** Gamma-encoded sRGB in 0–1 */
export function oklchToRgb(o: Oklch): [number, number, number] {
  return toLinear(o).map(encode) as [number, number, number]
}

const luminance = ([r, g, b]: number[]) => 0.2126 * decode(r) + 0.7152 * decode(g) + 0.0722 * decode(b)

/** WCAG 2 contrast ratio; fg may carry alpha and is composited over bg in sRGB */
export function contrast(fg: string, bg: string): number {
  const f = parseOklch(fg), b = oklchToRgb(parseOklch(bg))
  const fr = oklchToRgb(f).map((v, i) => v * f.a + b[i] * (1 - f.a))
  const l1 = luminance(fr), l2 = luminance(b)
  return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 1000) / 1000
}

/** The `--name: value;` custom properties of one top-level block, comments dropped */
export function readTokens(css: string, block: ':root' | '.dark'): Record<string, string> {
  const start = css.search(new RegExp(`^${block.replace('.', '\\.')}\\s*\\{`, 'm'))
  if (start < 0) throw new Error(`no ${block} block`)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('\n}', start))
  const out: Record<string, string> = {}
  for (const m of body.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}
