/**
 * Paints over a rect [left, top, width, height] of an RGBA buffer, in place:
 * each row becomes a linear blend from the pixel just left of the rect to the
 * pixel just right of it, so the body's shading carries straight across.
 * Used to remove maker claim badges ("World's No.1", ISI logos) from photos.
 */
export function patchRows(data, w, h, [left, top, width, height]) {
  const a = Math.max(0, left - 1), b = Math.min(w - 1, left + width)
  for (let y = top; y < Math.min(h, top + height); y++) {
    for (let x = left; x < left + width; x++) {
      const t = (x - a) / (b - a)
      for (let c = 0; c < 4; c++) {
        data[(y * w + x) * 4 + c] = Math.round(data[(y * w + a) * 4 + c] * (1 - t) + data[(y * w + b) * 4 + c] * t)
      }
    }
  }
  return data
}
