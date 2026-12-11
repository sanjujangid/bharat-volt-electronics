// Installed-app icons from the logo bolt: Android "any" + maskable, and the iOS apple-icon.
// Run: npm run icons. Colours are the dark-theme tokens as hex (see docs/brand-guidelines.md).
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

// keep in sync with BOLT_UPPER / BOLT_LOWER in src/components/layout/logo.tsx
const UPPER = 'M19.5 1 6 17.1 23.5 12.8Z'
const LOWER = 'M8.5 18.2h5.1L12.5 31l13.6-17.1Z'
const BOX = { cx: 16.05, cy: 16, h: 30 } // bolt bounds in its 32-unit grid: x 6–26.1, y 1–31

const INK = '#02090d' // --ink, dark
const LIGHT = '#7edde2' // --copper-light, dark
const DEEP = '#008388' // --copper-deep, dark

/** SVG for a square icon: bolt height = boltFrac of the side, centred; rx as a fraction of the side */
export function iconSvg(size, { boltFrac, rx = 0 }) {
  const s = (boltFrac * size) / BOX.h
  const tx = size / 2 - BOX.cx * s, ty = size / 2 - BOX.cy * s
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" rx="${rx * size}" fill="${INK}"/>
<g transform="translate(${tx} ${ty}) scale(${s})"><path d="${UPPER}" fill="${LIGHT}"/><path d="${LOWER}" fill="${DEEP}"/></g>
</svg>`
}

const OUT = [
  { file: 'public/icons/icon-192.png', size: 192, boltFrac: 0.64, rx: 0.22 },
  { file: 'public/icons/icon-512.png', size: 512, boltFrac: 0.64, rx: 0.22 },
  { file: 'public/icons/icon-maskable-512.png', size: 512, boltFrac: 0.56, opaque: true },
  { file: 'src/app/apple-icon.png', size: 180, boltFrac: 0.7, opaque: true },
]

mkdirSync('public/icons', { recursive: true })
for (const o of OUT) {
  let img = sharp(Buffer.from(iconSvg(o.size, o))).png()
  if (o.opaque) img = img.flatten({ background: INK }).removeAlpha()
  await img.toFile(o.file)
  console.log('wrote', o.file)
}
