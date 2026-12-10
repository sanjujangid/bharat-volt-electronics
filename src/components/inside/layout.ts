/** Shared cartridge layout for the SVG and 3D views: 3 rows of 3, water snakes left→right, right→left, left→right */
export const CARTRIDGES: { col: number; row: number }[] = Array.from({ length: 9 }, (_, i) => {
  const row = Math.floor(i / 3)
  const k = i % 3
  return { row, col: row % 2 === 0 ? k : 2 - k }
})
