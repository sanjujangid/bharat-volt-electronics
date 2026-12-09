'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import type { AirFryerSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, lathe, printTexture, roundedBox, softCylinder, useDispose } from '../geometry'

/** AERIXA air fryer: gloss black body, copper ring round the lid, drawer handle with a copper button */
export function AirFryer({ s, m }: { s: AirFryerSpec; m: Materials }) {
  const R = s.radius
  const H = s.height
  const g = useMemo(() => ({
    body: lathe([
      [0, 0], [R * 0.86, 0], [R * 0.93, 0.008], [R * 0.96, 0.04], [R, H * 0.85], [R * 0.985, H * 0.96], [R * 0.93, H], [0, H],
    ]),
    lid: softCylinder(R * 0.9, 0.006, 0.002),
    ring: new THREE.TorusGeometry(R * 0.935, 0.0045, 16, 128),
    seam: new THREE.TorusGeometry(R * 0.985, 0.0016, 8, 128),
    handle: roundedBox(0.055, 0.12, 0.06, 0.02, 6),
    button: softCylinder(0.011, 0.006, 0.002),
    foot: softCylinder(0.012, 0.008, 0.003),
    print: printTexture(512, 128, ctx => {
      ctx.fillStyle = 'rgba(236,236,236,0.92)'
      ctx.textAlign = 'center'
      ctx.font = `600 64px ${font()}`
      ctx.letterSpacing = '10px'
      ctx.fillText('AERIXA', 261, 72)
      ctx.font = `500 20px ${font()}`
      ctx.letterSpacing = '4px'
      ctx.fillText('KITCHEN APPLIANCES', 256, 110)
    }),
  }), [R, H])
  useDispose(g)

  return (
    <group position-y={-H / 2}>
      <mesh geometry={g.body} material={m.blackGloss} />
      <mesh geometry={g.lid} material={m.blackGlass} position-y={H + 0.002} />
      <mesh geometry={g.ring} material={m.copper} rotation-x={Math.PI / 2} position-y={H - 0.004} />
      <mesh geometry={g.seam} material={m.cavity} rotation-x={Math.PI / 2} position-y={H * 0.55} />
      <mesh position={[0, H * 0.74, R * 0.99 + 0.002]}>
        <planeGeometry args={[0.1, 0.025]} />
        <meshBasicMaterial map={g.print} transparent depthWrite={false} />
      </mesh>
      <group position={[0, H * 0.3, R + 0.018]} rotation-x={0.08}>
        <mesh geometry={g.handle} material={m.blackGloss} />
        <mesh geometry={g.button} material={m.copper} rotation-x={Math.PI / 2} position={[0, 0.03, 0.031]} />
      </group>
      {[0, 1, 2, 3].map(i => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4
        return <mesh key={i} geometry={g.foot} material={m.rubber} position={[Math.cos(a) * R * 0.7, -0.003, Math.sin(a) * R * 0.7]} />
      })}
    </group>
  )
}
