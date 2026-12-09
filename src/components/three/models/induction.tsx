'use client'

import { useMemo } from 'react'
import type { InductionSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, printTexture, roundedBox, roundedPanel, softCylinder, tube, useDispose } from '../geometry'

/** LUMINA: micro-crystal glass on a slim black body, cooking ring on the left, controls on the right */
export function Induction({ s, m }: { s: InductionSpec; m: Materials }) {
  const { width: W, depth: D } = s
  const g = useMemo(() => ({
    body: roundedBox(W - 0.004, 0.034, D - 0.004, 0.008),
    glass: roundedPanel(W, D, 0.014, 0.004, 0.0015),
    handle: tube([[0, 0, -0.09], [0.022, 0, -0.085], [0.03, 0, 0], [0.022, 0, 0.085], [0, 0, 0.09]], 0.0035),
    foot: softCylinder(0.007, 0.008, 0.002),
    print: printTexture(1024, 800, ctx => {
      // cooking zone ring
      ctx.strokeStyle = 'rgba(120,124,130,0.55)'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.arc(400, 410, 280, 0, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(180,184,190,0.5)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(400, 410, 300, Math.PI * 0.62, Math.PI * 0.38, true)
      ctx.stroke()
      // display
      ctx.fillStyle = 'rgba(30,8,8,0.9)'
      ctx.fillRect(800, 200, 150, 64)
      ctx.fillStyle = '#ff4433'
      ctx.font = `600 52px ${font()}`
      ctx.textAlign = 'center'
      ctx.fillText('1800', 875, 250)
      // touch keys
      ctx.strokeStyle = 'rgba(220,224,230,0.75)'
      ctx.lineWidth = 3
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 2; col++) {
          ctx.beginPath()
          ctx.arc(830 + col * 90, 340 + row * 110, 20, 0, Math.PI * 2)
          ctx.stroke()
        }
      ctx.fillStyle = 'rgba(220,224,230,0.7)'
      ctx.font = `500 34px ${font()}`
      ctx.textAlign = 'left'
      ctx.letterSpacing = '8px'
      ctx.fillText('AERIXA', 50, 70)
    }),
  }), [W, D])
  useDispose(g)

  return (
    <group position-y={-0.004}>
      <mesh geometry={g.body} material={m.matteBlack} position-y={-0.017} />
      <mesh geometry={g.glass} material={m.blackGlass} rotation-x={-Math.PI / 2} position-y={0.002} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.0043}>
        <planeGeometry args={[W - 0.01, D - 0.01]} />
        <meshBasicMaterial map={g.print} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {[-1, 1].map(k => (
        <mesh key={k} geometry={g.handle} material={m.steel} position={[k * (W / 2), -0.016, 0]} scale-x={k} />
      ))}
      {[-1, 1].flatMap(x => [-1, 1].map(z => (
        <mesh key={`${x}${z}`} geometry={g.foot} material={m.copper} position={[x * (W / 2 - 0.03), -0.038, z * (D / 2 - 0.03)]} />
      )))}
    </group>
  )
}
