'use client'

/** The current year in the visitor's browser; the build-time year is only the server fallback */
export function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>
}
