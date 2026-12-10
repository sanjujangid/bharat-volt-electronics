/** Calls onLost when the browser drops the WebGL context; returns the cleanup */
export function watchContextLoss(canvas: EventTarget, onLost: () => void) {
  const h = () => onLost()
  canvas.addEventListener('webglcontextlost', h)
  return () => canvas.removeEventListener('webglcontextlost', h)
}
