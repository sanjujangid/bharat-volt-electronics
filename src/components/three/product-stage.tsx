'use client'

import { Component, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useReducedMotion } from 'framer-motion'
import type { Visual } from '@/content/products'
import { ProductVisual } from '@/components/product/product-visual'
import { modelSpec } from '@/lib/model-spec'
import { cn } from '@/lib/utils'

const ProductScene = dynamic(() => import('./product-scene'), { ssr: false })

let webgl: boolean | undefined
function hasWebGL() {
  if (webgl === undefined) {
    try {
      const c = document.createElement('canvas')
      const ctx = c.getContext('webgl2') || c.getContext('webgl')
      webgl = !!ctx
      // release the probe so it does not count against the browser's context limit
      ctx?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      webgl = false
    }
  }
  return webgl
}
const noop = () => () => {}

class Fallback extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/**
 * 3D product on a turntable. Drag or use arrow keys to turn it; scroll turns
 * it where a scroll value is passed. Without WebGL it shows the product photo,
 * or a drawing for products without one.
 */
export function ProductStage({
  visual,
  image,
  label,
  scroll,
  exploded,
  className,
}: {
  visual: Visual
  image?: string
  label: string
  scroll?: { get(): number }
  exploded?: boolean
  className?: string
}) {
  // null on the server and first paint, so the fallback never flashes before the model
  const gl = useSyncExternalStore(noop, hasWebGL, () => null)
  const reduce = useReducedMotion()
  const spec = useMemo(() => modelSpec(visual), [visual])
  const wrap = useRef<HTMLDivElement>(null)
  const drag = useRef(0)
  const press = useRef<number | null>(null)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const [lost, setLost] = useState(false)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const fallback = image
    ? <Image src={image} alt={label} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-6" />
    : <ProductVisual visual={visual} label={label} className="absolute inset-0 aspect-auto h-full bg-transparent" />

  return (
    <div
      ref={wrap}
      role="img"
      aria-label={`${label}. Drag or use the arrow keys to turn it`}
      tabIndex={gl ? 0 : -1}
      className={cn('relative touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-ring/50', gl && 'cursor-grab active:cursor-grabbing', className)}
      onPointerDown={e => { press.current = e.clientX }}
      onPointerMove={e => {
        if (press.current === null) return
        drag.current += (e.clientX - press.current) * 0.008
        press.current = e.clientX
      }}
      onPointerUp={() => { press.current = null }}
      onPointerLeave={() => { press.current = null }}
      onPointerCancel={() => { press.current = null }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') { drag.current -= 0.3; e.preventDefault() }
        if (e.key === 'ArrowRight') { drag.current += 0.3; e.preventDefault() }
      }}
    >
      {(gl === false || lost) && fallback}
      {gl && !lost && (
        <Fallback fallback={fallback}>
          <div className={cn('absolute inset-0 transition-opacity duration-700 ease-brand', ready ? 'opacity-100' : 'opacity-0')}>
            <ProductScene spec={spec} scroll={scroll} drag={drag} exploded={exploded} motion={!reduce} active={active} onReady={() => setReady(true)} onLost={() => setLost(true)} />
          </div>
        </Fallback>
      )}
    </div>
  )
}
