import { useEffect, useRef } from 'react'

/** Swipe-to-close for the right-hand menu: a drag past 80 px, or a fast flick of more than 30 px, to the right */
export const shouldCloseOnDrag = (offsetX: number, velocityX: number): boolean =>
  offsetX > 80 || (offsetX > 30 && velocityX > 400)

type Win = {
  history: { pushState(state: unknown, unused: string): void; back(): void }
  addEventListener(type: 'popstate', l: () => void): void
  removeEventListener(type: 'popstate', l: () => void): void
}

/**
 * Call when the menu opens. Pushes one history entry so the Android back button or the
 * back gesture closes the menu instead of leaving the page. Returns the cleanup for when
 * the menu closes: it pops that entry, unless the back button already did, or a menu link
 * is navigating (pass true; the link replaces the entry instead).
 */
export function backToCloseCore(win: Win, close: () => void): (navigating?: boolean) => void {
  let pushed = true
  win.history.pushState({ menu: true }, '')
  const onPop = () => {
    if (!pushed) return
    pushed = false
    close()
  }
  win.addEventListener('popstate', onPop)
  return (navigating = false) => {
    win.removeEventListener('popstate', onPop)
    if (pushed && !navigating) win.history.back()
    pushed = false
  }
}

/** Back closes the menu while it is open. Returns markNavigating, for menu links that use replace */
export function useBackToClose(open: boolean, close: () => void): () => void {
  const navigating = useRef(false)
  const closeRef = useRef(close)
  useEffect(() => { closeRef.current = close })

  useEffect(() => {
    if (!open) return
    navigating.current = false
    const done = backToCloseCore(window, () => closeRef.current())
    return () => done(navigating.current)
  }, [open])

  return () => { navigating.current = true }
}
