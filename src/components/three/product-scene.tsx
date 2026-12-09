'use client'

import { useRef, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Spec } from '@/lib/model-spec'
import { ContactShadow, Studio } from './studio'
import { useMaterials } from './materials'
import { Chimney, chimneyHeight } from './models/chimney'
import { Hob } from './models/hob'
import { Induction } from './models/induction'
import { Geyser } from './models/geyser'
import { AirFryer } from './models/airfryer'
import { RO } from './models/ro'
import { Cabinet } from './models/cabinet'
import { watchContextLoss } from '@/lib/showcase'

/**
 * Every product family as a model built from its spec, lit like a product
 * photo. Loaded only in the browser, through ProductStage.
 */
export type SceneProps = {
  spec: Spec
  /** Scroll progress 0..1 that turns the model */
  scroll?: { get(): number }
  /** Yaw added by drag or arrow keys, in radians */
  drag: RefObject<number>
  exploded?: boolean
  motion: boolean
  active: boolean
  /** Called after the first frame is drawn, so the stage can fade the canvas in */
  onReady?: () => void
  /** Called when the browser drops the WebGL context, so the stage can show the photo */
  onLost?: () => void
}

const { damp } = THREE.MathUtils
const TAN = Math.tan(THREE.MathUtils.degToRad(28 / 2))

/** Visible size [w, h], camera elevation (rad) and floor height, per family */
function frame(s: Spec, exploded: boolean) {
  switch (s.kind) {
    case 'chimney': { const h = chimneyHeight(s); return { size: [s.width, h], elev: 0.16, floor: -h / 2 - 0.05 } }
    case 'hob': return exploded ? { size: [0.8, 0.62], elev: 0.42, floor: -0.075 } : { size: [0.8, 0.42], elev: 0.6, floor: -0.075 }
    case 'induction': return { size: [0.44, 0.3], elev: 0.72, floor: -0.045 }
    case 'geyser': return { size: [s.width, s.height], elev: 0.1, floor: -s.height / 2 - 0.05 }
    case 'airfryer': return { size: [0.34, 0.36], elev: 0.22, floor: -s.height / 2 - 0.002 }
    case 'ro': return { size: [s.width + 0.02, s.height + 0.02], elev: 0.1, floor: -s.height / 2 - 0.05 }
    case 'cabinet': return { size: [s.width + 0.02, s.height + 0.02], elev: 0.14, floor: -s.height / 2 - 0.002 }
  }
}

export default function ProductScene(p: SceneProps) {
  return (
    <Canvas
      frameloop={p.active ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ fov: 28, position: [0, 0.3, 2.5], near: 0.05, far: 20 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        if (p.onLost) watchContextLoss(gl.domElement, p.onLost)
      }}
      className="!absolute inset-0"
    >
      <Studio />
      <Models {...p} />
      <ReadySignal onReady={p.onReady} />
    </Canvas>
  )
}

function Models(p: SceneProps) {
  const m = useMaterials()
  const f = frame(p.spec, !!p.exploded)
  const s = p.spec
  return (
    <>
      <CameraRig size={f.size as [number, number]} elev={f.elev} />
      <Turntable {...p}>
        <Enter key={JSON.stringify(s)} motion={p.motion}>
          {s.kind === 'chimney' && <Chimney s={s} m={m} />}
          {s.kind === 'hob' && <Hob s={s} m={m} exploded={!!p.exploded} motion={p.motion} />}
          {s.kind === 'induction' && <Induction s={s} m={m} />}
          {s.kind === 'geyser' && <Geyser s={s} m={m} />}
          {s.kind === 'airfryer' && <AirFryer s={s} m={m} />}
          {s.kind === 'ro' && <RO s={s} m={m} />}
          {s.kind === 'cabinet' && <Cabinet s={s} m={m} />}
        </Enter>
      </Turntable>
      <ContactShadow footprint={s.footprint} y={f.floor} />
    </>
  )
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const sent = useRef(false)
  useFrame(() => {
    if (sent.current) return
    sent.current = true
    requestAnimationFrame(() => onReady?.())
  })
  return null
}

/** Frames the model to fit the canvas, whatever its aspect, and eases between products */
function CameraRig({ size, elev }: { size: [number, number]; elev: number }) {
  const aspect = useThree(s => s.size.width / Math.max(s.size.height, 1))
  const target = useRef(new THREE.Vector3())
  const placed = useRef(false)
  useFrame(({ camera }, dt) => {
    const dist = Math.max(size[1] / (2 * TAN), size[0] / (2 * TAN * aspect)) * 1.55 + 0.15
    target.current.set(0, Math.sin(elev) * dist, Math.cos(elev) * dist)
    if (!placed.current) { camera.position.copy(target.current); placed.current = true }
    camera.position.lerp(target.current, 1 - Math.exp(-4 * dt))
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Turntable({ scroll, drag, motion, children }: SceneProps & { children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!g.current) return
    const fromScroll = motion && scroll ? (scroll.get() - 0.5) * 1.6 : 0
    const target = -0.45 + fromScroll + (drag.current ?? 0)
    g.current.rotation.y = damp(g.current.rotation.y, target, 5, dt)
  })
  return <group ref={g} rotation-y={-0.45}>{children}</group>
}

/** Each new model settles in with a short scale and quarter-turn, instead of a cut */
function Enter({ motion, children }: { motion: boolean; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  const k = useRef(motion ? 0 : 1)
  useFrame((_, dt) => {
    if (!g.current) return
    k.current = damp(k.current, 1, 6, dt)
    g.current.scale.setScalar(0.9 + 0.1 * k.current)
    g.current.rotation.y = (1 - k.current) * -0.7
  })
  return <group ref={g}>{children}</group>
}
