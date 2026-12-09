import { useEffect } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * Geometry helpers. Every visible edge is rounded (bevel segments >= 4,
 * round parts >= 48 segments) so silhouettes never read as low-poly.
 */

export const roundedBox = (w: number, h: number, d: number, r: number, seg = 6) =>
  new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2) * 0.999)

export function roundedRect(w: number, h: number, r: number, s = new THREE.Shape()) {
  const x = -w / 2, y = -h / 2
  r = Math.min(r, w / 2, h / 2)
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/** A flat slab facing +z, centred, with a soft bevel on its face edge (glass, fascias, panels) */
export function roundedPanel(w: number, h: number, r: number, depth: number, bevel = Math.min(0.004, depth / 3)) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, Math.max(r - bevel, 0.001)), {
    depth: Math.max(depth - bevel * 2, 0.0005),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 24,
  })
  g.translate(0, 0, -depth / 2 + bevel)
  return g
}

/** Surface of revolution around y; points are [radius, y] from bottom to top */
export const lathe = (pts: [number, number][], seg = 64) =>
  new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)

/** Rounded vertical cylinder: a lathe with soft top and bottom edges */
export function softCylinder(r: number, h: number, edge = Math.min(0.012, r / 3)) {
  const pts: [number, number][] = [[0, 0]]
  for (let i = 0; i <= 6; i++) {
    const a = (Math.PI / 2) * (i / 6)
    pts.push([r - edge + Math.sin(a) * edge, edge - Math.cos(a) * edge])
  }
  for (let i = 0; i <= 6; i++) {
    const a = (Math.PI / 2) * (i / 6)
    pts.push([r - edge + Math.cos(a) * edge, h - edge + Math.sin(a) * edge])
  }
  pts.push([0, h])
  return lathe(pts).translate(0, -h / 2, 0)
}

/** Tube along a smooth path */
export const tube = (points: [number, number, number][], radius: number, closed = false) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), closed),
    64,
    radius,
    24,
    closed,
  )

/** Dispose every geometry in a record when the component unmounts */
export function useDispose(geo: Record<string, THREE.BufferGeometry | THREE.Texture>) {
  useEffect(() => () => Object.values(geo).forEach(g => g.dispose()), [geo])
}

/**
 * Printed artwork (logos, displays, icons) drawn on a canvas. Transparent
 * background; sizes are in canvas pixels.
 */
export function printTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  draw(ctx)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** The page's own sans (Manrope, loaded by next/font), so printed labels match the site */
export const font = () => getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif'
