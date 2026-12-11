'use client'

import { useRef, useSyncExternalStore } from 'react'
import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getPref, nextPref, setPref, THEME_EVENT, THEME_KEY, type ThemePref } from '@/lib/theme'
import { radioKeyIndex } from '@/lib/radio'
import { cn } from '@/lib/utils'

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === THEME_KEY) onChange() }
  window.addEventListener(THEME_EVENT, onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(THEME_EVENT, onChange)
    window.removeEventListener('storage', onStorage)
  }
}

/** The visitor's theme preference; 'system' on the server and before hydration */
function useThemePref(): ThemePref {
  return useSyncExternalStore(subscribe, getPref, () => 'system')
}

const OPTIONS: { pref: ThemePref; label: string; Icon: LucideIcon }[] = [
  { pref: 'system', label: 'System', Icon: Monitor },
  { pref: 'light', label: 'Light', Icon: Sun },
  { pref: 'dark', label: 'Dark', Icon: Moon },
]
const opt = (p: ThemePref) => OPTIONS.find(o => o.pref === p)!

/** Header button: cycles System → Light → Dark; the icon shows the current choice */
export function ThemeToggle({ className }: { className?: string }) {
  const pref = useThemePref()
  const { label, Icon } = opt(pref)
  const next = opt(nextPref(pref)).label

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setPref(nextPref(pref))}
      className={className}
      aria-label={`Theme: ${label}. Switch to ${next}`}
      title={`Theme: ${label}`}
    >
      <Icon className="size-[18px]" strokeWidth={1.5} />
    </Button>
  )
}

/** Mobile menu: the three choices as a radio group (WAI-ARIA radio pattern, 48 px targets) */
export function ThemeRadios() {
  const pref = useThemePref()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const current = OPTIONS.findIndex(o => o.pref === pref)

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const k = radioKeyIndex(e.key, i, OPTIONS.length)
    if (k === null) return
    e.preventDefault()
    setPref(OPTIONS[k].pref)
    refs.current[k]?.focus()
  }

  return (
    <div role="radiogroup" aria-labelledby="theme-label" className="space-y-2">
      <p id="theme-label" className="text-sm text-muted-foreground">Theme</p>
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-secondary p-1">
        {OPTIONS.map(({ pref: p, label, Icon }, i) => (
          <button
            key={p}
            ref={el => { refs.current[i] = el }}
            type="button"
            role="radio"
            aria-checked={i === current}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setPref(p)}
            onKeyDown={e => onKeyDown(e, i)}
            className={cn(
              'flex min-h-12 items-center justify-center gap-1.5 rounded-md text-sm transition-colors',
              i === current ? 'bg-background text-foreground shadow-sm' : 'text-soft-foreground hover:text-foreground',
            )}
          >
            <Icon aria-hidden className="size-4" strokeWidth={1.5} /> {label}
          </button>
        ))}
      </div>
    </div>
  )
}
