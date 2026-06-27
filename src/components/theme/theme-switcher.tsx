'use client'

import { useTheme } from './theme-provider'
import { Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeSwitcher({ className }: { className?: string }) {
  const { resolved, setTheme } = useTheme()
  const isDark = resolved === 'dark'

  const toggle = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button onClick={toggle} aria-label="Toggle theme"
      className={cn('inline-flex p-2 rounded-lg transition-all text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-container-low)]', className)}>
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
