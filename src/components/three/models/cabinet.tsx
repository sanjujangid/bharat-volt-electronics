'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import type { CabinetSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, printTexture, roundedBox, softCylinder, tube, useDispose } from '../geometry'

const ROYAL = '#1f5fd6'
const STAGES = ['RO', 'UV', 'UF', 'TDS', 'ALK', 'Cu']

/** Cabinet front: Royal Blue logo, stage indicator column and status lamps */
function frontPrint(finish: CabinetSpec['finish']) {
  const ink = finish === 'white' ? '#2c3440' : '#eef1f5'
  const soft = finish === 'white' ? 'rgba(44,52,64,0.45)' : 'rgba(238,241,245,0.5)'
  return printTexture(1024, 768, ctx => {
    // logo: "Royal" in ink, "Blue" reversed out of a blue tab
    ctx.textBaseline = 'alphabetic'
    ctx.font = `italic 600 64px ${font()}`
    const a = ctx.measureText('Royal').width
    ctx.font = `italic 700 60px ${font()}`
    const b = ctx.measureText('Blue').width
    const x0 = 470 - (a + 18 + b + 28) / 2
    ctx.font = `italic 600 64px ${font()}`
    ctx.fillStyle = ink
    ctx.fillText('Royal', x0, 262)
    const tab = finish === 'blue' ? '#f4f6fa' : ROYAL
    ctx.fillStyle = tab
    ctx.beginPath()
    ctx.roundRect(x0 + a + 12, 204, b + 34, 74, 12)
    ctx.fill()
    ctx.font = `italic 700 60px ${font()}`
    ctx.fillStyle = finish === 'blue' ? ROYAL : '#ffffff'
    ctx.fillText('Blue', x0 + a + 28, 260)
    ctx.font = `500 22px ${font()}`
    ctx.letterSpacing = '8px'
    ctx.textAlign = 'center'
    ctx.fillStyle = soft
    ctx.fillText('WATER PURIFIER', 470, 322)
    ctx.letterSpacing = '0px'
    // status lamps, left
    STAGES.forEach((_, i) => {
      const y = 140 + i * 66
      ctx.fillStyle = finish === 'blue' ? '#9cc3ff' : ROYAL
      ctx.beginPath()
      ctx.arc(96, y, 15, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(96, y, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    // indicator slot and stage column, right
    ctx.fillStyle = soft
    ctx.globalAlpha = 0.45
    ctx.beginPath()
    ctx.roundRect(800, 118, 16, 380, 8)
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.font = `600 24px ${font()}`
    ctx.lineWidth = 2.5
    STAGES.forEach((s, i) => {
      const y = 112 + i * 66
      ctx.strokeStyle = soft
      ctx.beginPath()
      ctx.roundRect(858, y, 92, 52, 8)
      ctx.stroke()
      ctx.fillStyle = ink
      ctx.fillText(s, 904, y + 35)
    })
  })
}

/** The blue wave graphic printed on the clear cover */
function wavePrint() {
  return printTexture(1024, 480, ctx => {
    const band = (y0: number, y1: number, lift: number, thick: number) => {
      ctx.beginPath()
      ctx.moveTo(0, y0)
      ctx.bezierCurveTo(300, y0 + 40, 560, y1 + lift, 1024, y1)
      ctx.lineTo(1024, y1 + thick * 0.4)
      ctx.bezierCurveTo(600, y1 + lift + thick * 1.6, 320, y0 + thick + 50, 0, y0 + thick)
      ctx.closePath()
    }
    const g = ctx.createLinearGradient(0, 0, 1024, 0)
    g.addColorStop(0, '#0b2f86')
    g.addColorStop(0.5, '#2f7bff')
    g.addColorStop(1, '#0b2f86')
    band(300, 120, 120, 70)
    ctx.fillStyle = g
    ctx.fill()
    band(300, 120, 120, 6)
    ctx.fillStyle = 'rgba(170,210,255,0.9)'
    ctx.fill()
    band(392, 230, 110, 18)
    ctx.fillStyle = 'rgba(205,214,226,0.85)'
    ctx.fill()
  })
}

/**
 * Aqua Royal Blue cabinet RO: a gloss cabinet with the tap and stage
 * indicators, under a clear acrylic cover where every filter is on show.
 */
export function Cabinet({ s, m }: { s: CabinetSpec; m: Materials }) {
  const { width: W, height: H, depth: D } = s
  const CH = 0.27
  const g = useMemo(() => ({
    cabinet: roundedBox(W, CH, D, 0.03, 8),
    band: roundedBox(W - 0.036, 0.012, D - 0.036, 0.006, 6),
    cover: roundedBox(W - 0.02, H - CH - 0.012, D - 0.02, 0.04, 10),
    deck: roundedBox(W - 0.04, 0.006, D - 0.04, 0.003, 4),
    cartLong: softCylinder(0.018, 0.14, 0.006),
    cartShort: softCylinder(0.018, 0.09, 0.006),
    membrane: softCylinder(0.022, 0.2, 0.007),
    pump: softCylinder(0.021, 0.055, 0.007),
    label: new THREE.CylinderGeometry(0.0185, 0.0185, 0.045, 48, 1, true),
    tap: tube([[0, 0, 0], [0, 0, 0.03], [0, -0.012, 0.046], [0, -0.032, 0.05]], 0.0065),
    lever: roundedBox(0.008, 0.026, 0.008, 0.003, 4),
    rose: softCylinder(0.016, 0.01, 0.004),
    front: frontPrint(s.finish),
    wave: wavePrint(),
  }), [W, H, D, s.finish])
  useDispose(g)

  const shell = s.finish === 'white' ? m.whiteABS : s.finish === 'black' ? m.blackGloss : m.blueGloss
  const y0 = -H / 2
  const cabY = y0 + CH / 2
  const coverH = H - CH - 0.012
  const coverY = y0 + CH + 0.012 + coverH / 2
  const across = Math.PI / 2
  // filters lie across the cabinet, as in the real unit
  const filters: { geo: THREE.BufferGeometry; mat: THREE.Material; x: number; y: number; label?: boolean }[] = [
    { geo: g.cartLong, mat: m.cartridgeWhite, x: -0.06, y: coverY + 0.045, label: true },
    { geo: g.cartShort, mat: m.copper, x: 0.09, y: coverY + 0.045 },
    { geo: g.cartLong, mat: m.membrane, x: -0.06, y: coverY - 0.005, label: true },
    { geo: g.cartShort, mat: m.cartridgeWhite, x: 0.09, y: coverY - 0.005, label: true },
    { geo: g.membrane, mat: m.cartridgeWhite, x: 0.03, y: coverY - 0.055, label: true },
    { geo: g.pump, mat: m.cartridgeCarbon, x: -0.12, y: coverY - 0.055 },
  ]

  return (
    <group>
      {/* cabinet, front print and tap */}
      <mesh geometry={g.cabinet} material={shell} position-y={cabY} />
      <mesh position={[0, cabY + 0.005, D / 2 + 0.0015]}>
        <planeGeometry args={[W - 0.02, (W - 0.02) * 0.75]} />
        <meshBasicMaterial map={g.front} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <group position={[0, cabY - 0.07, D / 2]}>
        <mesh geometry={g.rose} material={m.chrome} rotation-x={across} position-z={0.004} />
        <mesh geometry={g.tap} material={m.chrome} />
        <mesh geometry={g.lever} material={m.chrome} position={[0, 0.014, 0.03]} rotation-x={-0.4} />
      </group>
      <mesh geometry={g.band} material={m.chrome} position-y={y0 + CH + 0.006} />

      {/* filters under the clear cover */}
      <mesh geometry={g.deck} material={m.greyABS} position-y={y0 + CH + 0.015} />
      {filters.map((f, i) => (
        <group key={i} position={[f.x, f.y, -0.025]} rotation-z={across}>
          <mesh geometry={f.geo} material={f.mat} />
          {f.label && <mesh geometry={g.label} material={m.labelBlue} />}
        </group>
      ))}
      <mesh position={[0, coverY - 0.004, (D - 0.02) / 2 - 0.003]}>
        <planeGeometry args={[W - 0.08, (W - 0.08) * (480 / 1024)]} />
        <meshBasicMaterial map={g.wave} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh geometry={g.cover} material={m.acrylic} position-y={coverY} />
    </group>
  )
}
