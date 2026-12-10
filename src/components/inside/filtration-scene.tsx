'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { watchContextLoss } from '@/lib/webgl'
import { Studio } from './studio'
import { CARTRIDGES } from './layout'

/**
 * The one 3D view on the site: a clear shell with the nine cartridges in stage
 * order and a copper band of water filling the tubing as the page scrolls.
 * Renders on demand only: frames are drawn when progress or the glow changes.
 */
export type SceneProps = { active: number; progress: MotionValue<number>; onReady(): void; onLost(): void }

const COPPER = new THREE.Color('#e07a3f')
const POS = CARTRIDGES.map(c => new THREE.Vector3((c.col - 1) * 0.4, (1 - c.row) * 0.32, 0))
const { damp } = THREE.MathUtils

export default function FiltrationScene(p: SceneProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ fov: 30, position: [0, 0.15, 3.1], near: 0.1, far: 20 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        watchContextLoss(gl.domElement, p.onLost)
      }}
      className="!absolute inset-0"
    >
      <Studio />
      <Purifier {...p} />
    </Canvas>
  )
}

function Purifier({ active, progress, onReady }: SceneProps) {
  const invalidate = useThree(s => s.invalidate)
  const group = useRef<THREE.Group>(null)
  const glow = useRef(POS.map(() => 0))
  const sent = useRef(false)

  const tube = useMemo(() => {
    const pts = [new THREE.Vector3(-0.62, POS[0].y, 0.1)]
    POS.forEach((v, i) => {
      if (i > 0 && POS[i - 1].y !== v.y) {
        const edge = POS[i - 1].x > 0 ? 0.62 : -0.62
        pts.push(new THREE.Vector3(edge, POS[i - 1].y, 0.1), new THREE.Vector3(edge, v.y, 0.1))
      }
      pts.push(new THREE.Vector3(v.x, v.y, 0.1))
    })
    pts.push(new THREE.Vector3(0.62, POS[8].y, 0.1))
    const curve = new THREE.CurvePath<THREE.Vector3>()
    for (let i = 1; i < pts.length; i++) curve.add(new THREE.LineCurve3(pts[i - 1], pts[i]))
    return new THREE.TubeGeometry(curve as unknown as THREE.Curve<THREE.Vector3>, 400, 0.014, 8, false)
  }, [])
  const water = useMemo(() => tube.clone(), [tube])
  const cartridge = useMemo(() => new THREE.CapsuleGeometry(0.075, 0.24, 8, 24).rotateZ(Math.PI / 2), [])
  const mats = useMemo(() => POS.map(() => new THREE.MeshPhysicalMaterial({ color: '#e9e6e1', roughness: 0.35, clearcoat: 0.6, emissive: COPPER, emissiveIntensity: 0 })), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.42, 1.12, 0.42)), [])
  const shell = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: 0.6, roughness: 0.15, thickness: 0.2, transparent: true, opacity: 0.06, depthWrite: false }), [])

  useEffect(() => () => { tube.dispose(); water.dispose(); edges.dispose(); cartridge.dispose(); mats.forEach(m => m.dispose()); shell.dispose() }, [tube, water, edges, cartridge, mats, shell])
  useEffect(() => progress.on('change', () => invalidate()), [progress, invalidate])
  useEffect(() => { invalidate() }, [active, invalidate])

  useFrame((_, dt) => {
    const t = Math.min(Math.max(progress.get(), 0), 1)
    const count = water.index ? water.index.count : 0
    water.setDrawRange(0, Math.floor((count * t) / 3) * 3)
    let moving = false
    glow.current.forEach((g, i) => {
      const target = i === active ? 1.1 : i < active ? 0.18 : 0
      const next = damp(g, target, 8, dt)
      if (Math.abs(next - target) > 0.01) moving = true
      glow.current[i] = next
      mats[i].emissiveIntensity = next
    })
    if (group.current) {
      const yaw = -0.4 + t * 0.55
      group.current.rotation.y = damp(group.current.rotation.y, yaw, 6, dt)
      if (Math.abs(group.current.rotation.y - yaw) > 0.002) moving = true
    }
    if (moving) invalidate()
    if (!sent.current) { sent.current = true; requestAnimationFrame(() => onReady()) }
  })

  return (
    <group ref={group} rotation={[0.18, -0.4, 0]}>
      {/* clear shell: a faint glass volume, its edges, and a dark back plate the cartridges read against */}
      <mesh material={shell}>
        <boxGeometry args={[1.42, 1.12, 0.42]} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#b4b1ac" transparent opacity={0.35} />
      </lineSegments>
      <mesh position-z={-0.2}>
        <planeGeometry args={[1.38, 1.08]} />
        <meshStandardMaterial color="#141416" roughness={0.6} metalness={0.2} />
      </mesh>
      {POS.map((v, i) => <mesh key={i} geometry={cartridge} material={mats[i]} position={v} />)}
      <mesh geometry={tube}>
        <meshStandardMaterial color="#8c8a86" roughness={0.5} transparent opacity={0.5} />
      </mesh>
      <mesh geometry={water}>
        <meshStandardMaterial color={COPPER} emissive={COPPER} emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}
