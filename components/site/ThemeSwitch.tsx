'use client'

import { useEffect, useState } from 'react'

type Theme = 'auto' | 'light' | 'dark'
const OPTIONS: Theme[] = ['auto', 'light', 'dark']

/**
 * auto / light / dark. "auto" follows the operating system. The choice is
 * saved in localStorage and applied as data-theme on <html>; a script in the
 * layout applies it before first paint so there's no flash.
 */
export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>('auto')

  useEffect(() => {
    const saved = document.documentElement.dataset.theme
    if (saved === 'light' || saved === 'dark') setTheme(saved)
  }, [])

  const choose = (t: Theme) => {
    setTheme(t)
    const root = document.documentElement
    try {
      if (t === 'auto') {
        delete root.dataset.theme
        localStorage.removeItem('theme')
      } else {
        root.dataset.theme = t
        localStorage.setItem('theme', t)
      }
    } catch {
      // Private mode can refuse storage; the theme still applies for this visit.
    }
  }

  return (
    <div role="group" aria-label="Color theme" className="flex gap-3">
      {OPTIONS.map(t => (
        <button
          key={t}
          type="button"
          onClick={() => choose(t)}
          aria-pressed={theme === t}
          className={
            theme === t
              ? 'text-ink underline decoration-accent decoration-2 underline-offset-[5px] cursor-pointer'
              : 'hover:text-ink transition-colors cursor-pointer'
          }
        >
          {t}
        </button>
      ))}
    </div>
  )
}
