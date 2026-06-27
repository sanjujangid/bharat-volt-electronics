'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export function LiveIndicator() {
  const [liveTime, setLiveTime] = useState(new Date())
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      setLiveTime(new Date())
      setPulse(p => !p)
    }, 3000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex items-center gap-2">
      <div className={cn('w-2 h-2 rounded-full bg-green-500', pulse && 'animate-pulse')} />
      <span className="text-xs text-[var(--fg-muted)]">
        Live dashboard · Updated {liveTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </span>
    </div>
  )
}
