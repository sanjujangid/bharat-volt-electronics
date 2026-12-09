'use client'

import { useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import type { GeyserSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, printTexture, roundedBox, roundedPanel, roundedRect, softCylinder, useDispose } from '../geometry'

function mark(color: string) {
  return printTexture(512, 128, ctx => {
    ctx.fillStyle = color
    ctx.textAlign = 'center'
    ctx.font = `600 64px ${font()}`
    ctx.letterSpacing = '10px'
    ctx.fillText('AERIXA', 261, 70)
    ctx.font = `italic 400 22px Georgia, serif`
    ctx.letterSpacing = '2px'
    ctx.fillText('Power Meets Grace', 256, 108)
  })
}

/** KEPA front: sage panel with grey bands and a dark control strip, drawn as one print */
function kepaFace() {
  return printTexture(512, 512, ctx => {
    const s = new Path2D()
    const r = 70
    s.roundRect(16, 16, 480, 480, r)
    ctx.save()
    ctx.clip(s)
    ctx.fillStyle = '#86b9a3'
    ctx.fillRect(0, 0, 512, 512)
    ctx.fillStyle = 'rgba(70,82,88,0.55)'
    for (let i = 0; i < 9; i++) ctx.fillRect(0, 40 + i * 52, 512, 18)
    ctx.restore()
    ctx.fillStyle = '#121416'
    ctx.beginPath()
    ctx.roundRect(40, 200, 432, 112, 56)
    ctx.fill()
    ctx.fillStyle = '#f2f2f2'
    ctx.font = `500 44px ${font()}`
    ctx.fillText('72', 80, 272)
    ctx.font = `600 34px ${font()}`
    ctx.letterSpacing = '6px'
    ctx.textAlign = 'center'
    ctx.fillText('AERIXA', 262, 268)
  })
}

export function Geyser({ s, m }: { s: GeyserSpec; m: Materials }) {
  const g = useMemo(() => {
    const capsule = new THREE.ExtrudeGeometry(roundedRect(0.24, 0.34, 0.09), {
      depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 10, curveSegments: 32,
    }).translate(0, 0, -0.04)
    return {
      capsule,
      accent: roundedPanel(0.05, 0.24, 0.025, 0.014),
      tank: roundedBox(s.width, s.height * 0.9, s.depth, 0.07, 8),
      tankPanel: roundedPanel(0.07, 0.15, 0.012, 0.008),
      diamond: roundedPanel(0.34, 0.34, 0.08, 0.2, 0.04),
      cyl: softCylinder(0.16, 0.5, 0.03),
      band: softCylinder(0.163, 0.035, 0.008),
      pipe: softCylinder(0.0075, 0.045, 0.002),
      cap: softCylinder(0.011, 0.016, 0.003),
      dial: softCylinder(0.022, 0.014, 0.004),
      led: roundedBox(0.012, 0.016, 0.004, 0.0015, 3),
      darkMark: mark('rgba(40,42,46,0.9)'),
      kepa: kepaFace(),
      display: printTexture(128, 96, ctx => {
        ctx.fillStyle = '#16181a'
        ctx.fillRect(0, 0, 128, 96)
        ctx.fillStyle = '#ff4a3a'
        ctx.font = `600 54px ${font()}`
        ctx.textAlign = 'center'
        ctx.fillText('88', 64, 68)
      }),
    }
  }, [s.width, s.height, s.depth])
  useDispose(g)

  const label = (y: number, z: number, w = 0.12) => (
    <mesh position={[0, y, z]}>
      <planeGeometry args={[w, w / 4]} />
      <meshBasicMaterial map={g.darkMark} transparent depthWrite={false} />
    </mesh>
  )
  const pipes = (y: number, x = 0.032, caps?: [THREE.Material, THREE.Material]) =>
    [-1, 1].map((k, i) => (
      <group key={k} position={[k * x, y, 0]}>
        <mesh geometry={g.pipe} material={m.chrome} />
        {caps && <mesh geometry={g.cap} material={caps[i]} position-y={-0.025} />}
      </group>
    ))

  let body: ReactNode
  switch (s.form) {
    case 'instant':
      body = (
        <>
          <mesh geometry={g.capsule} material={m.whiteABS} />
          <mesh geometry={g.accent} material={m.greyABS} position={[0, 0.05, 0.072]} />
          {label(-0.08, 0.0705)}
          <mesh geometry={g.led} material={m.ledRed} position={[0, -0.13, 0.068]} />
          {pipes(-0.2)}
        </>
      )
      break
    case 'tank':
      body = (
        <>
          <mesh geometry={g.tank} material={m.whiteABS} />
          {label(0.12, s.depth / 2 + 0.001, 0.16)}
          <mesh geometry={g.tankPanel} material={m.whiteABS} position={[0, -0.09, s.depth / 2 + 0.002]} />
          <mesh position={[0, -0.065, s.depth / 2 + 0.0065]}>
            <planeGeometry args={[0.04, 0.03]} />
            <meshBasicMaterial map={g.display} toneMapped={false} />
          </mesh>
          <mesh geometry={g.dial} material={m.chrome} rotation-x={Math.PI / 2} position={[0, -0.12, s.depth / 2 + 0.008]} />
          {pipes(-s.height * 0.45 - 0.02, 0.05)}
        </>
      )
      break
    case 'diamond':
      body = (
        <>
          <mesh geometry={g.diamond} material={m.whiteABS} rotation-z={Math.PI / 4} />
          <mesh position-z={0.101} rotation-z={Math.PI / 4}>
            <planeGeometry args={[0.27, 0.27]} />
            <meshBasicMaterial map={g.kepa} transparent depthWrite={false} />
          </mesh>
          <mesh geometry={g.dial} material={m.whiteABS} rotation-x={Math.PI / 2} position={[0.075, 0, 0.11]} />
          {pipes(-0.245, 0.028, [m.ledRed, m.ledBlue])}
        </>
      )
      break
    case 'cylinder':
      body = (
        <>
          <mesh geometry={g.cyl} material={m.whiteABS} />
          <mesh geometry={g.band} material={m.graphite} position-y={0.215} />
          <mesh geometry={g.band} material={m.graphite} position-y={-0.215} />
          {label(0.14, 0.161, 0.13)}
          <mesh geometry={g.dial} material={m.whiteABS} rotation-x={Math.PI / 2} position={[0, -0.17, 0.162]} />
          {pipes(-0.27, 0.04, [m.ledRed, m.copper])}
        </>
      )
      break
  }
  return <group>{body}</group>
}
