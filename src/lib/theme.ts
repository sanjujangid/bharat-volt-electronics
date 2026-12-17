export const THEME_KEY = 'bv-theme'
/** Fired on window when the visitor changes the theme preference in this tab */
export const THEME_EVENT = 'bv-theme'

export type ThemePref = 'light' | 'dark' | 'system'

export const readPref = (stored: string | null): ThemePref =>
  stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system'

export const resolveTheme = (pref: ThemePref, systemDark: boolean): 'light' | 'dark' =>
  pref === 'system' ? (systemDark ? 'dark' : 'light') : pref

/** --background per theme as hex (some browsers ignore oklch in the theme-color meta) */
export const THEME_COLORS = { light: '#f4f7f9', dark: '#071115' } as const

const ORDER: ThemePref[] = ['system', 'light', 'dark']
export const nextPref = (p: ThemePref): ThemePref => ORDER[(ORDER.indexOf(p) + 1) % ORDER.length]

/**
 * Runs before paint. Applies the stored choice, or the system scheme when there is none,
 * and keeps following the system while the choice is "system" (it re-reads storage on each change).
 * Every theme-color meta gets the applied theme's colour, so a manual choice also colours the browser bar.
 */
export const themeScript = `(function(){try{var k='${THEME_KEY}',d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');function p(){try{var v=localStorage.getItem(k);return v==='light'||v==='dark'?v:'system'}catch(e){return 'system'}}function a(){var v=p(),dk=v==='dark'||(v==='system'&&m.matches);d.classList.toggle('dark',dk);document.querySelectorAll('meta[name=theme-color]').forEach(function(e){e.setAttribute('content',dk?'${THEME_COLORS.dark}':'${THEME_COLORS.light}')})}a();m.addEventListener('change',a)}catch(e){}})()`

/** Browser only: store the choice, apply it, and tell subscribers in this tab */
export function setPref(p: ThemePref) {
  try { localStorage.setItem(THEME_KEY, p) } catch {}
  const theme = resolveTheme(p, matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.querySelectorAll('meta[name=theme-color]').forEach(e => e.setAttribute('content', THEME_COLORS[theme]))
  window.dispatchEvent(new Event(THEME_EVENT))
}

/** Browser only: the stored choice */
export function getPref(): ThemePref {
  try { return readPref(localStorage.getItem(THEME_KEY)) } catch { return 'system' }
}
