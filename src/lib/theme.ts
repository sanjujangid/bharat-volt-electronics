export const THEME_KEY = 'bv-theme'

/** Runs before paint: dark unless the visitor chose light earlier. */
export const themeScript = `try{if(localStorage.getItem('${THEME_KEY}')==='light'){document.documentElement.classList.remove('dark')}}catch(e){}`
