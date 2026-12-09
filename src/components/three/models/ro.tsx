'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import type { ROSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, printTexture, roundedBox, roundedPanel, softCylinder, tube, useDispose } from '../geometry'
import { BOLT_LOWER, BOLT_UPPER } from '@/components/layout/logo'

/** Black glass fascia print: BharatVolt mark, model name and a live readout */
function fasciaPrint(model: string, showTds: boolean) {
  return printTexture(1040, 800, ctx => {
    const cx = 520
    // wordmark: spark-gap bolt + BHARATVOLT in tracked caps
    ctx.font = `600 72px ${font()}`
    ctx.letterSpacing = '10px'
    const w = ctx.measureText('BHARATVOLT').width - 10
    const boltW = 72
    const x0 = cx - (boltW + 22 + w) / 2
    ctx.save()
    ctx.translate(x0, 150)
    ctx.scale(2.4, 2.4)
    ctx.fillStyle = '#f2a36f'
    ctx.fill(new Path2D(BOLT_UPPER))
    ctx.fillStyle = '#c4622e'
    ctx.fill(new Path2D(BOLT_LOWER))
    ctx.restore()
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#f1efec'
    ctx.fillText('BHARATVOLT', x0 + boltW + 22, 215)
    // model name
    ctx.font = `500 40px ${font()}`
    ctx.letterSpacing = '14px'
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(200,196,190,0.85)'
    ctx.fillText(model.toUpperCase(), cx + 7, 318)
    ctx.fillStyle = 'rgba(232,149,92,0.7)'
    ctx.fillRect(cx - 40, 352, 80, 3)
    // readout
    ctx.letterSpacing = '0px'
    if (showTds) {
      ctx.font = `300 190px ${font()}`
      ctx.fillStyle = '#f6efe8'
      ctx.fillText('42', cx - 40, 590)
      ctx.font = `500 34px ${font()}`
      ctx.textAlign = 'left'
      ctx.fillStyle = 'rgba(200,196,190,0.85)'
      ctx.fillText('TDS', cx + 70, 520)
      ctx.fillText('ppm', cx + 70, 570)
    } else {
      ctx.strokeStyle = 'rgba(232,149,92,0.9)'
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.arc(cx, 520, 74, -Math.PI / 2, Math.PI * 1.15)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(200,196,190,0.25)'
      ctx.beginPath()
      ctx.arc(cx, 520, 74, Math.PI * 1.15, Math.PI * 1.5)
      ctx.stroke()
      ctx.font = `400 34px ${font()}`
      ctx.fillStyle = 'rgba(241,239,236,0.92)'
      ctx.fillText('Pure', cx, 532)
    }
    // status row
    const labels = ['Purifying', 'Tank full', 'Service']
    ctx.font = `500 28px ${font()}`
    ctx.textAlign = 'center'
    labels.forEach((l, i) => {
      const x = cx + (i - 1) * 250
      ctx.fillStyle = i === 0 ? '#ff9a5a' : 'rgba(200,196,190,0.35)'
      ctx.beginPath()
      ctx.arc(x, 690, 9, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(200,196,190,0.7)'
      ctx.fillText(l, x, 750)
    })
  })
}

/**
 * BharatVolt Aquaneer wall-mount RO: a solid upper body with a black glass
 * fascia, and a filter bay below where the three stages show through a smoked
 * window, so the buyer sees what they are paying for.
 */
export function RO({ s, m }: { s: ROSpec; m: Materials }) {
  const { width: W, height: H, depth: D } = s
  const g = useMemo(() => ({
    upper: roundedBox(W, 0.26, D, 0.045, 8),
    base: roundedBox(W, 0.05, D, 0.022, 8),
    side: roundedBox(0.026, 0.2, D, 0.012, 6),
    back: roundedBox(W - 0.04, 0.2, 0.02, 0.006),
    band: roundedBox(W + 0.003, 0.01, D + 0.003, 0.005, 6),
    fascia: roundedPanel(W - 0.036, 0.2, 0.026, 0.008),
    window: roundedPanel(W - 0.044, 0.17, 0.014, 0.004, 0.0015),
    cart: softCylinder(0.028, 0.15, 0.008),
    cap: softCylinder(0.031, 0.02, 0.006),
    hoop: new THREE.TorusGeometry(0.0285, 0.002, 12, 64),
    tap: tube([[0, 0, 0], [0, 0, 0.03], [0, -0.01, 0.048], [0, -0.03, 0.052]], 0.0065),
    lever: roundedBox(0.008, 0.026, 0.008, 0.003, 4),
    print: fasciaPrint(s.model, s.model.includes('Pro')),
  }), [W, D, s.model])
  useDispose(g)

  const shell = s.body === 'white' ? m.whiteABS : m.graphite
  const trim = s.body === 'copper' ? m.copper : m.chrome
  const zf = D / 2
  const carts: [THREE.Material, THREE.Material][] = [
    [m.cartridgeWhite, m.greyABS],
    [m.cartridgeCarbon, m.greyABS],
    [m.membrane, s.body === 'copper' ? m.copper : m.greyABS],
  ]

  return (
    <group>
      {/* upper body + fascia */}
      <mesh geometry={g.upper} material={shell} position-y={H / 2 - 0.13} />
      <mesh geometry={g.fascia} material={m.blackGlass} position={[0, H / 2 - 0.125, zf + 0.002]} />
      <mesh position={[0, H / 2 - 0.125, zf + 0.0065]}>
        <planeGeometry args={[W - 0.05, (W - 0.05) * (800 / 1040)]} />
        <meshBasicMaterial map={g.print} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh geometry={g.band} material={trim} position-y={H / 2 - 0.262} />

      {/* filter bay */}
      {[-1, 1].map(k => <mesh key={k} geometry={g.side} material={shell} position={[k * (W / 2 - 0.013), -0.085, 0]} />)}
      <mesh geometry={g.back} material={m.cavity} position={[0, -0.085, -D / 2 + 0.03]} />
      {carts.map(([body, cap], i) => (
        <group key={i} position={[(i - 1) * 0.074, -0.09, -0.02]}>
          <mesh geometry={g.cart} material={body} />
          <mesh geometry={g.cap} material={cap} position-y={0.075} />
          <mesh geometry={g.hoop} material={cap} rotation-x={Math.PI / 2} position-y={-0.04} />
        </group>
      ))}
      <mesh geometry={g.window} material={m.smoked} position={[0, -0.1, zf - 0.006]} />

      {/* base and tap */}
      <mesh geometry={g.base} material={shell} position-y={-H / 2 + 0.025} />
      <group position={[0, -H / 2 + 0.03, zf - 0.01]}>
        <mesh geometry={g.tap} material={trim} />
        <mesh geometry={g.lever} material={trim} position={[0, 0.014, 0.03]} rotation-x={-0.4} />
      </group>
    </group>
  )
}
