'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { HobSpec } from '@/lib/model-spec'
import type { Materials } from '../materials'
import { font, lathe, printTexture, roundedBox, roundedPanel, softCylinder, tube, useDispose } from '../geometry'

const { damp } = THREE.MathUtils
/** Lift per layer in the Parts view: glass, burners, supports */
const LIFT = { glass: 0.07, burners: 0.16, supports: 0.27 }

export function Hob({ s, m, exploded, motion }: { s: HobSpec; m: Materials; exploded: boolean; motion: boolean }) {
  const { width: W, depth: D } = s
  const r = s.burners[0].r
  const g = useMemo(() => {
    const ring = lathe([
      [r * 0.36, 0], [r * 0.96, 0], [r, 0.004], [r, 0.015], [r * 0.93, 0.021],
      [r * 0.62, 0.021], [r * 0.52, 0.015], [r * 0.46, 0.011], [r * 0.36, 0.011],
    ])
    const tray = lathe([[r * 0.98, 0.0015], [r * 1.42, 0.0015], [r * 1.55, 0.006], [r * 1.5, 0.008], [r * 1.38, 0.004], [r * 0.98, 0.003]])
    const finger = tube([[r * 1.62, 0, 0], [r * 1.58, 0.042, 0], [r * 1.05, 0.054, 0], [r * 0.72, 0.05, 0]], 0.0045)
    return {
      glass: roundedPanel(W, D, 0.02, 0.008, 0.003),
      body: roundedBox(W - 0.03, 0.05, D - 0.04, 0.006),
      foot: softCylinder(0.014, 0.012, 0.004),
      ring,
      cap: softCylinder(r * 0.47, 0.009, 0.003),
      port: new THREE.TorusGeometry(r * 0.97, 0.0016, 12, 64),
      tray,
      bar: roundedBox(r * 2.8, 0.009, 0.009, 0.003, 4),
      leg: roundedBox(0.009, 0.05, 0.009, 0.003, 4),
      prong: roundedBox(r * 0.62, 0.009, 0.009, 0.003, 4),
      supportRing: new THREE.TorusGeometry(r * 1.38, 0.0045, 16, 96),
      finger,
      knob: softCylinder(0.017, 0.024, 0.005),
      knobCap: softCylinder(0.0045, 0.03, 0.002),
      flame: new THREE.ConeGeometry(0.0055, 0.024, 12).translate(0, 0.012, 0),
      print: printTexture(512, 96, ctx => {
        ctx.fillStyle = 'rgba(200,204,210,0.7)'
        ctx.textAlign = 'center'
        ctx.font = `500 54px ${font()}`
        ctx.letterSpacing = '12px'
        ctx.fillText('AERIXA', 262, 66)
      }),
    }
  }, [W, D, r])
  useDispose(g)

  const glassRef = useRef<THREE.Group>(null)
  const burnRef = useRef<THREE.Group>(null)
  const supRef = useRef<THREE.Group>(null)
  const flames = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => {
    const k = exploded ? 1 : 0
    if (glassRef.current) glassRef.current.position.y = damp(glassRef.current.position.y, LIFT.glass * k, 6, dt)
    if (burnRef.current) burnRef.current.position.y = damp(burnRef.current.position.y, LIFT.burners * k, 6, dt)
    if (supRef.current) supRef.current.position.y = damp(supRef.current.position.y, LIFT.supports * k, 6, dt)
    if (motion && flames.current) {
      const t = clock.elapsedTime
      flames.current.children.forEach((f, i) => { f.scale.y = 1 + 0.16 * Math.sin(t * 9 + i * 1.7) })
    }
  })

  const square = s.support === 'square'
  const knobs = [-0.075, -0.025, 0.025, 0.075]

  return (
    <group position-y={-0.01}>
      {/* body and feet */}
      <mesh geometry={g.body} material={m.matteBlack} position-y={-0.025} />
      {[-1, 1].flatMap(x => [-1, 1].map(z => (
        <mesh key={`${x}${z}`} geometry={g.foot} material={m.rubber} position={[x * (W / 2 - 0.05), -0.056, z * (D / 2 - 0.05)]} />
      )))}
      {!square && knobs.map((x, i) => (
        <group key={i} position={[x * 3.2, -0.022, D / 2 - 0.018]} rotation-x={Math.PI / 2}>
          <mesh geometry={g.knob} material={m.matteBlack} />
          <mesh geometry={g.knobCap} material={m.chrome} position-y={0.004} />
        </group>
      ))}

      {/* toughened glass top */}
      <group ref={glassRef}>
        <mesh geometry={g.glass} material={m.blackGlass} rotation-x={-Math.PI / 2} position-y={0.004} />
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.0085, square ? -0.02 : 0.02]}>
          <planeGeometry args={[0.16, 0.03]} />
          <meshBasicMaterial map={g.print} transparent depthWrite={false} toneMapped={false} />
        </mesh>
        {square && knobs.map((x, i) => (
          <group key={i} position={[x, 0.02, D / 2 - 0.06]}>
            <mesh geometry={g.knob} material={m.matteBlack} />
            <mesh geometry={g.knobCap} material={m.chrome} position-y={0.006} rotation-z={Math.PI / 2} />
          </group>
        ))}
      </group>

      {/* brass burners, with steel trays on the ring model */}
      <group ref={burnRef}>
        <group ref={flames}>
          {s.burners.flatMap((b, bi) =>
            Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2
              return (
                <mesh
                  key={`${bi}-${i}`}
                  geometry={g.flame}
                  material={m.flame}
                  position={[b.x + Math.cos(a) * r * 1.02, 0.024, b.z + Math.sin(a) * r * 1.02]}
                  rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]}
                />
              )
            }),
          )}
        </group>
        {s.burners.map((b, i) => (
          <group key={i} position={[b.x, 0.008, b.z]}>
            {!square && <mesh geometry={g.tray} material={m.steel} />}
            <mesh geometry={g.ring} material={m.brass} />
            <mesh geometry={g.port} material={m.brassDark} rotation-x={Math.PI / 2} position-y={0.012} />
            <mesh geometry={g.cap} material={m.brassDark} position-y={0.022} />
          </group>
        ))}
      </group>

      {/* cast iron pan supports */}
      <group ref={supRef}>
        {s.burners.map((b, i) => (
          <group key={i} position={[b.x, 0.008, b.z]}>
            {square ? (
              <>
                {[0, 1, 2, 3].map(k => (
                  <group key={k} rotation-y={(k * Math.PI) / 2}>
                    <mesh geometry={g.bar} material={m.castIron} position={[0, 0.05, r * 1.4]} />
                    <mesh geometry={g.prong} material={m.castIron} position={[0, 0.054, r * 1.1]} rotation-y={Math.PI / 2} />
                  </group>
                ))}
                {[-1, 1].flatMap(x => [-1, 1].map(z => (
                  <mesh key={`${x}${z}`} geometry={g.leg} material={m.castIron} position={[x * r * 1.4, 0.025, z * r * 1.4]} />
                )))}
              </>
            ) : (
              <>
                <mesh geometry={g.supportRing} material={m.castIron} rotation-x={Math.PI / 2} position-y={0.038} />
                {[0, 1, 2, 3].map(k => (
                  <mesh key={k} geometry={g.finger} material={m.castIron} rotation-y={Math.PI / 4 + (k * Math.PI) / 2} />
                ))}
              </>
            )}
          </group>
        ))}
      </group>
    </group>
  )
}
