'use client'

import { useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import type { ChimneySpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, printTexture, roundedBox, roundedPanel, softCylinder, useDispose } from '../geometry'

/** Overall height per form, so the scene can frame and ground it */
export const chimneyHeight = (s: ChimneySpec) =>
  ({ t: 0.5, curved: 0.5, vertical: 0.74, pyramid: 0.64, ductless: 0.56 })[s.form]

const D = 0.48

/** Brand mark printed on the duct cover, silver as on the real hoods */
function markTexture() {
  return printTexture(512, 128, ctx => {
    ctx.fillStyle = 'rgba(205,208,214,0.85)'
    ctx.textAlign = 'center'
    ctx.font = `500 64px ${font()}`
    ctx.letterSpacing = '14px'
    ctx.fillText('AERIXA', 263, 74)
    ctx.font = `500 17px ${font()}`
    ctx.letterSpacing = '6px'
    ctx.fillStyle = 'rgba(205,208,214,0.6)'
    ctx.fillText('HOME APPLIANCES', 259, 108)
  })
}

/** Touch strip: hand-motion icons, speed dots and a 4-digit display */
function controlTexture() {
  return printTexture(1024, 64, ctx => {
    ctx.fillStyle = 'rgba(235,240,245,0.8)'
    ctx.strokeStyle = 'rgba(235,240,245,0.8)'
    ctx.lineWidth = 3
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.arc(310 + i * 46, 32, 9, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.arc(612 + i * 46, 32, 9, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.font = `500 34px ${font()}`
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(150,200,255,0.95)'
    ctx.fillText('88:88', 512, 44)
    ctx.fillStyle = 'rgba(235,240,245,0.7)'
    ctx.font = `500 30px ${font()}`
    ctx.fillText('✋', 110, 44)
    ctx.fillText('✋', 914, 44)
  })
}

export function Chimney({ s, m }: { s: ChimneySpec; m: Materials }) {
  const W = s.width
  const H = chimneyHeight(s)
  const dw = W >= 0.75 ? 0.28 : 0.25
  const g = useMemo(() => {
    const curveShape = new THREE.Shape()
    // curved canopy profile in (u = -z, v = y), 6 mm band
    const outer = new THREE.QuadraticBezierCurve(
      new THREE.Vector2(-(D / 2 - 0.004), 0.03),
      new THREE.Vector2(-(D / 2 - 0.1), 0.15),
      new THREE.Vector2(-(-D / 2 + 0.12), 0.155),
    ).getPoints(40)
    curveShape.moveTo(outer[0].x, outer[0].y)
    outer.forEach(p => curveShape.lineTo(p.x, p.y))
    ;[...outer].reverse().forEach(p => curveShape.lineTo(p.x + 0.004, p.y - 0.006))
    const canopy = new THREE.ExtrudeGeometry(curveShape, {
      depth: W * 0.985, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 4, curveSegments: 40,
    })
    canopy.translate(0, 0, -(W * 0.985) / 2)
    canopy.rotateY(Math.PI / 2)

    const frustum = new THREE.CylinderGeometry(0.13, 0.42, 0.22, 4, 1, false).toNonIndexed()
    frustum.rotateY(Math.PI / 4)
    frustum.scale(W / (0.42 * Math.SQRT2), 1, 0.46 / (0.42 * Math.SQRT2))
    frustum.computeVertexNormals()

    return {
      mark: markTexture(),
      control: controlTexture(),
      tHood: roundedBox(W, 0.08, D, 0.012),
      tGlass: roundedPanel(W - 0.004, D - 0.004, 0.012, 0.006),
      tray: roundedBox(W - 0.08, 0.004, D - 0.12, 0.0015),
      led: roundedBox(0.11, 0.003, 0.022, 0.001),
      duct: roundedBox(dw, 0.42, 0.24, 0.006),
      ductShort: roundedBox(dw, 0.36, 0.24, 0.006),
      ductV: roundedBox(0.3, 0.34, 0.22, 0.006),
      ductP: roundedBox(0.2, 0.36, 0.16, 0.006),
      rim: roundedBox(W, 0.03, D - 0.02, 0.01),
      canopy,
      vBody: roundedBox(W, 0.4, 0.3, 0.01),
      vLip: roundedBox(W * 0.97, 0.024, 0.28, 0.008),
      vBand1: roundedPanel(W, 0.43, 0.01, 0.006),
      vBand3: roundedPanel(W, (0.43 - 0.008) / 3, 0.006, 0.006),
      pBase: roundedBox(W, 0.055, 0.5, 0.008),
      frustum,
      button: softCylinder(0.0065, 0.008, 0.002),
      disc: softCylinder(0.016, 0.003, 0.001),
      lBody: roundedBox(W * 0.95, 0.46, 0.28, 0.03),
      lGlass: roundedPanel(W * 0.95 + 0.004, 0.464, 0.045, 0.008),
      collar: softCylinder(0.058, 0.05, 0.006),
      collarRing: softCylinder(0.062, 0.016, 0.004),
    }
  }, [W, dw])
  useDispose(g)

  const markMat = <meshBasicMaterial map={g.mark} transparent depthWrite={false} toneMapped={false} />
  const controlMat = <meshBasicMaterial map={g.control} transparent depthWrite={false} toneMapped={false} />
  const back = -D / 2

  const duct = (geo: THREE.BufferGeometry, y: number, z: number, h: number, w: number, d: number) => (
    <group position={[0, y + h / 2, z]}>
      <mesh geometry={geo} material={m.matteBlack} />
      <mesh position={[0, h * 0.08, d / 2 + 0.001]}>
        <planeGeometry args={[w * 0.66, w * 0.165]} />
        {markMat}
      </mesh>
    </group>
  )
  const leds = (y: number, z: number) =>
    [-1, 1].map(k => <mesh key={k} geometry={g.led} material={m.ledWarm} position={[k * (W / 2 - 0.1), y, z]} />)

  let body: ReactNode
  switch (s.form) {
    case 't':
      body = (
        <>
          <mesh geometry={g.tHood} material={m.matteBlack} position-y={0.04} />
          {s.glassPanels > 0 && <mesh geometry={g.tGlass} material={m.blackGlass} rotation-x={-Math.PI / 2} position-y={0.083} />}
          <mesh geometry={g.tray} material={m.steel} position-y={-0.001} />
          {leds(-0.003, D / 2 - 0.07)}
          <mesh position={[0, 0.04, D / 2 + 0.001]}>
            <planeGeometry args={[W * 0.5, 0.032]} />
            {controlMat}
          </mesh>
          {duct(g.duct, 0.08, back + 0.14, 0.42, dw, 0.24)}
        </>
      )
      break
    case 'curved':
      body = (
        <>
          <mesh geometry={g.rim} material={m.matteBlack} position-y={0.015} />
          <mesh geometry={g.canopy} material={m.blackGlass} />
          <mesh geometry={g.tray} material={m.steel} position-y={-0.001} />
          {leds(-0.003, D / 2 - 0.08)}
          <mesh position={[0, 0.058, D / 2 - 0.022]} rotation-x={-0.62}>
            <planeGeometry args={[W * 0.5, 0.028]} />
            {controlMat}
          </mesh>
          {duct(g.ductShort, 0.14, back + 0.14, 0.36, dw, 0.24)}
        </>
      )
      break
    case 'vertical': {
      const zf = back + 0.3
      const bh = (0.43 - 0.008) / 3
      body = (
        <>
          <mesh geometry={g.vBody} material={m.matteBlack} position={[0, 0.215, back + 0.15]} />
          <mesh geometry={g.vLip} material={m.matteBlack} position={[0, 0.012, back + 0.155]} />
          <mesh geometry={g.tray} material={m.steel} position={[0, -0.001, back + 0.15]} scale={[1, 1, 0.62]} />
          <group position={[0, 0.235, zf + 0.022]} rotation-x={-0.14}>
            {s.glassPanels === 3
              ? [0, 1, 2].map(i => <mesh key={i} geometry={g.vBand3} material={m.blackGlass} position-y={(1 - i) * (bh + 0.004)} />)
              : <mesh geometry={g.vBand1} material={m.blackGlass} />}
            <mesh position={[0, s.glassPanels === 3 ? bh + 0.004 : -0.07, 0.0045]}>
              <planeGeometry args={[W * 0.46, 0.024]} />
              {controlMat}
            </mesh>
          </group>
          {duct(g.ductV, 0.4, back + 0.13, 0.34, 0.3, 0.22)}
        </>
      )
      break
    }
    case 'pyramid':
      body = (
        <>
          <mesh geometry={g.pBase} material={m.matteBlack} position-y={0.0275} />
          <mesh geometry={g.frustum} material={m.matteBlack} position-y={0.055 + 0.11} />
          <mesh geometry={g.tray} material={m.steel} position-y={-0.001} />
          {[-1, 1].map(k => <mesh key={k} geometry={g.disc} material={m.ledWarm} position={[k * 0.16, -0.002, 0.1]} />)}
          {[0, 1, 2, 3, 4].map(i => (
            <mesh key={i} geometry={g.button} material={m.chrome} rotation-x={Math.PI / 2} position={[W * 0.12 + i * 0.026, 0.028, 0.252]} />
          ))}
          {duct(g.ductP, 0.265, -0.02, 0.36, 0.2, 0.16)}
        </>
      )
      break
    case 'ductless': {
      const zc = back + 0.16
      body = (
        <>
          <mesh geometry={g.lBody} material={m.matteBlack} position={[0, 0.23, zc]} />
          <mesh geometry={g.lGlass} material={m.blackGlass} position={[0, 0.23, zc + 0.14 + 0.004]} />
          <mesh position={[0, 0.25, zc + 0.149]}>
            <planeGeometry args={[W * 0.5, 0.026]} />
            {controlMat}
          </mesh>
          <mesh position={[0, 0.1, zc + 0.149]}>
            <planeGeometry args={[0.2, 0.05]} />
            {markMat}
          </mesh>
          <mesh geometry={g.collar} material={m.matteBlack} position={[0, 0.46 + 0.025, zc]} />
          <mesh geometry={g.collarRing} material={m.castIron} position={[0, 0.46 + 0.04, zc]} />
          {[-1, 1].map(k => <mesh key={k} geometry={g.disc} material={m.ledWarm} position={[k * 0.13, -0.002, zc + 0.08]} />)}
        </>
      )
      break
    }
  }

  return <group position-y={-H / 2}>{body}</group>
}
