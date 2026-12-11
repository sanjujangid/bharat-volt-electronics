/** Index a radio group moves to for a key press (WAI-ARIA radio pattern), or null if the key does nothing */
export function radioKeyIndex(key: string, i: number, n: number): number | null {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (i + 1) % n
    case 'ArrowLeft':
    case 'ArrowUp':
      return (i - 1 + n) % n
    case 'Home':
      return 0
    case 'End':
      return n - 1
    default:
      return null
  }
}
