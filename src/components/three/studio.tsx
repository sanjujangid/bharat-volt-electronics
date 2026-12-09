'use client'

import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Photo-studio lighting: an environment of three softboxes (key top-left,
 * fill right, strip behind) over a dark cyclorama, so glass and gloss carry
 * long, soft reflections instead of a room's window grid.
 */
function softboxScene() {
  const scene = new THREE.Scene()
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(10, 32, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#0f0f11'), side: THREE.BackSide }),
  )
  scene.add(room)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#1c1b1a') }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -1.2
  scene.add(floor)
  const box = (w: number, h: number, power: number, color: string, pos: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    )
    m.position.set(...pos)
    m.lookAt(0, 0, 0)
    scene.add(m)
  }
  box(3.2, 2.2, 2.4, '#fff6ec', [-2.6, 3.2, 2.4]) // key
  box(1.6, 3, 0.8, '#ffffff', [3.4, 0.6, 1.2]) // fill
  box(5, 0.5, 1.6, '#ffffff', [0, 1.6, -3.6]) // strip behind, edge light
  box(0.6, 3, 0.3, '#ffb98a', [-3.2, 0.2, -1.6]) // warm copper kicker
  return scene
}

export function Studio() {
  const get = useThree(s => s.get)
  useEffect(() => {
    const { gl, scene } = get()
    const pmrem = new THREE.PMREMGenerator(gl)
    const src = softboxScene()
    const env = pmrem.fromScene(src, 0.02).texture
    scene.environment = env
    scene.environmentIntensity = 1
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
      src.traverse(o => {
        if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() }
      })
    }
  }, [get])
  return (
    <>
      <directionalLight position={[-2, 3, 2.5]} intensity={1.1} color="#fff4ea" />
      <directionalLight position={[2.5, 1.2, -2.5]} intensity={0.9} color="#e07a3f" />
      <ambientLight intensity={0.08} />
    </>
  )
}

/** Soft contact shadow sized to the model footprint, darker at the core */
export function ContactShadow({ footprint, y }: { footprint: [number, number]; y: number }) {
  const tex = useMemo(() => {
    const n = 512
    const c = document.createElement('canvas')
    c.width = c.height = n
    const ctx = c.getContext('2d')!
    const wide = ctx.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2)
    wide.addColorStop(0, 'rgba(0,0,0,0.38)')
    wide.addColorStop(0.55, 'rgba(0,0,0,0.14)')
    wide.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = wide
    ctx.fillRect(0, 0, n, n)
    const core = ctx.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 4)
    core.addColorStop(0, 'rgba(0,0,0,0.35)')
    core.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = core
    ctx.fillRect(0, 0, n, n)
    return new THREE.CanvasTexture(c)
  }, [])
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y} scale={[footprint[0] * 1.6, footprint[1] * 1.6, 1]} renderOrder={-1}>
      <planeGeometry />
      <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.5} />
    </mesh>
  )
}
