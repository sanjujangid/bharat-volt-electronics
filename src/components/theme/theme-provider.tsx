'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Theme = 'light' | 'dark' | 'auto'

interface ThemeCtx {
  theme: Theme
  resolved: 'light' | 'dark'
  setTheme: (t: Theme) => void
}

const Ctx = createContext<ThemeCtx>({
  theme: 'light', resolved: 'light', setTheme: () => {},
})

export function useTheme() { return useContext(Ctx) }

const KEY = 'bv-theme'

function getSystem(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function apply(t: Theme): 'light' | 'dark' {
  const r = t === 'auto' ? getSystem() : t
  document.documentElement.setAttribute('data-theme', r)
  document.documentElement.style.colorScheme = r
  return r
}

export function ThemeProvider({
  children,
  defaultTheme = 'light',
}: {
  children: ReactNode
  defaultTheme?: Theme
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)
  const [resolved, setResolved] = useState<'light' | 'dark'>(
    defaultTheme === 'dark' ? 'dark' : 'light'
  )

  useEffect(() => {
    // Pick up stored preference on client
    const stored = localStorage.getItem(KEY) as Theme | null
    const active = stored ?? defaultTheme
    setThemeState(active)
    setResolved(apply(active))

    // Watch system for 'auto' mode
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const cur = (localStorage.getItem(KEY) as Theme | null) ?? defaultTheme
      if (cur === 'auto') setResolved(apply('auto'))
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [defaultTheme])

  const setTheme = (t: Theme) => {
    localStorage.setItem(KEY, t)
    setThemeState(t)
    setResolved(apply(t))
  }

  return <Ctx.Provider value={{ theme, resolved, setTheme }}>{children}</Ctx.Provider>
}
