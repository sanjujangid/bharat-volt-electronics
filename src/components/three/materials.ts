import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * PBR materials shared by every model. Matte surfaces carry a fine noise
 * roughness map so reflections break up the way powder coat and ABS do.
 */

function noiseTexture(spread: number) {
  const n = 256
  const c = document.createElement('canvas')
  c.width = c.height = n
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(n, n)
  for (let i = 0; i < n * n; i++) {
    const v = 128 + (Math.random() * 2 - 1) * spread * 255
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v
    img.data[i * 4 + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(4, 4)
  return t
}

/** Brushed steel: fine horizontal streaks */
function brushTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 64
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, 512, 64)
  for (let i = 0; i < 900; i++) {
    const g = 100 + Math.random() * 60
    ctx.fillStyle = `rgb(${g},${g},${g})`
    ctx.fillRect(Math.random() * 512, Math.random() * 64, 40 + Math.random() * 200, 1)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

export function useMaterials() {
  const m = useMemo(() => {
    const noise = noiseTexture(0.06)
    const brush = brushTexture()
    const P = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(o)
    return {
      textures: { noise, brush },
      matteBlack: P({ color: '#1b1c20', roughness: 0.55, metalness: 0.2, roughnessMap: noise }),
      blackGlass: P({ color: '#050506', roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 0.9 }),
      steel: P({ color: '#c9ced4', metalness: 1, roughness: 0.3, roughnessMap: brush, anisotropy: 0.6 }),
      brass: P({ color: '#c08a45', metalness: 1, roughness: 0.26 }),
      brassDark: P({ color: '#8a5f2c', metalness: 1, roughness: 0.45 }),
      castIron: P({ color: '#1b1b1d', metalness: 0.55, roughness: 0.72, roughnessMap: noise }),
      whiteABS: P({ color: '#f1f1ee', roughness: 0.3, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.18, roughnessMap: noise }),
      greyABS: P({ color: '#b7babe', roughness: 0.38, metalness: 0.05, clearcoat: 0.3 }),
      graphite: P({ color: '#5a5c62', roughness: 0.42, metalness: 0.1, clearcoat: 0.7, clearcoatRoughness: 0.12, roughnessMap: noise }),
      blackGloss: P({ color: '#0d0d0f', roughness: 0.2, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 }),
      chrome: P({ color: '#ffffff', metalness: 1, roughness: 0.07 }),
      copper: P({ color: '#c0703e', metalness: 1, roughness: 0.24 }),
      sage: P({ color: '#8fc0aa', roughness: 0.4, clearcoat: 0.4 }),
      rubber: P({ color: '#0e0e10', roughness: 0.9 }),
      cartridgeWhite: P({ color: '#ebe8e1', roughness: 0.55 }),
      cartridgeCarbon: P({ color: '#26272a', roughness: 0.5, metalness: 0.2 }),
      membrane: P({ color: '#dfe6ea', roughness: 0.35, clearcoat: 0.5 }),
      /** smoked acrylic window; plain transparency, no transmission pass */
      smoked: P({ color: '#1b1e22', roughness: 0.06, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.38, depthWrite: false }),
      water: P({ color: '#a9d6f2', roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false }),
      cavity: P({ color: '#0b0c0e', roughness: 0.8 }),
      /** clear acrylic cover over the filters */
      acrylic: P({ color: '#ffffff', roughness: 0.04, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.14, depthWrite: false }),
      blueGloss: P({ color: '#1d4fb8', roughness: 0.22, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 }),
      labelBlue: P({ color: '#2259c9', roughness: 0.45 }),
      ledWarm: new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1dc').multiplyScalar(2.2) }),
      ledCopper: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a5a').multiplyScalar(1.6) }),
      ledRed: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3b2f').multiplyScalar(1.4) }),
      ledBlue: new THREE.MeshBasicMaterial({ color: new THREE.Color('#7fc4ff').multiplyScalar(1.5) }),
      flame: new THREE.MeshBasicMaterial({ color: '#4d7dff', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
    }
  }, [])
  useEffect(() => () => {
    Object.values(m).forEach(v => {
      if (v instanceof THREE.Material) v.dispose()
    })
    m.textures.noise.dispose()
    m.textures.brush.dispose()
  }, [m])
  return m
}

export type Materials = ReturnType<typeof useMaterials>
