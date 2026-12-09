'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '@/content/products'
import { ProductStage } from '@/components/three/product-stage'
import { cn } from '@/lib/utils'

type View = '3d' | 'parts' | 'photo'

/** Product page model: turn it in 3D, see the maker's photo, and on hobs lift the parts apart */
export function ProductViewer({ p }: { p: Product }) {
  const [view, setView] = useState<View>('3d')
  const [finish, setFinish] = useState(0)
  const v = p.finishes?.[finish]?.visual ?? p.visual
  const views: [View, string][] = [['3d', '3D model'], ...(v.kind === 'hob' ? [['parts', 'Parts'] as [View, string]] : []), ...(p.image ? [['photo', 'Photo'] as [View, string]] : [])]
  const layers = v.kind === 'hob' ? ['Pan supports', 'Brass burners', 'Toughened glass top', 'Body and knobs'] : null

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-[radial-gradient(120%_90%_at_50%_0%,var(--secondary),var(--background))]">
      <div className="relative aspect-[4/3] w-full">
        <ProductStage visual={v} image={p.image} label={`3D model of ${p.name}`} exploded={view === 'parts'} className="absolute inset-0" />
        <AnimatePresence>
          {view === 'photo' && p.image && (
            <motion.div
              key="photo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-white"
            >
              <Image src={p.image} alt={`${p.name}, photo by Aerixa`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain p-6" priority />
            </motion.div>
          )}
        </AnimatePresence>
        {layers && view === 'parts' && (
          <ol className="glass pointer-events-none absolute right-4 top-4 space-y-1 rounded-lg px-3 py-2 text-right font-mono text-xs text-soft-foreground">
            {layers.map(l => <li key={l}>{l}</li>)}
          </ol>
        )}
      </div>
      <div className="glass absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl px-3 py-2">
        <p className="font-mono text-xs text-muted-foreground">{view === 'photo' ? 'Photo' : 'Drag to turn'}</p>
        {p.finishes && (
          <div role="tablist" aria-label="Cabinet colour" className="flex gap-1 rounded-lg bg-secondary/70 p-1">
            {p.finishes.map((f, i) => (
              <button
                key={f.label}
                role="tab"
                aria-selected={finish === i}
                onClick={() => setFinish(i)}
                className={cn(
                  'h-10 rounded-md px-3 text-sm transition-colors duration-150 sm:h-8',
                  finish === i ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
        {views.length > 1 && (
          <div role="tablist" aria-label="Model view" className="flex gap-1 rounded-lg bg-secondary/70 p-1">
            {views.map(([value, label]) => (
              <button
                key={value}
                role="tab"
                aria-selected={view === value}
                onClick={() => setView(value)}
                className={cn(
                  'h-10 rounded-md px-3 sm:h-8 text-sm transition-colors duration-150',
                  view === value ? 'bg-card text-foreground shadow-xs' : 'text-soft-foreground hover:text-foreground',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
