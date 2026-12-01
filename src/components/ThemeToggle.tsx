// Light/dark switch. Follows the system preference by default; flipping the
// switch saves an override in localStorage. Flipping it back to match the
// system clears the override so the site follows the system again.

import { useEffect, useState } from 'react'
import './ThemeToggle.css'

type Theme = 'light' | 'dark'
const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function readOverride(): Theme | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

function writeOverride(value: Theme | null) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors (private mode, etc.)
  }
}

function ThemeToggle() {
  const [systemTheme, setSystemTheme] = useState<Theme>(() =>
    window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
  )
  const [override, setOverride] = useState<Theme | null>(readOverride)

  // Track live changes to the system preference.
  useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY)
    const onChange = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const theme: Theme = override ?? systemTheme

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleToggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const newOverride = next === systemTheme ? null : next
    writeOverride(newOverride)
    setOverride(newOverride)
  }

  return (
    <div className="theme-toggle">
      <button
        type="button"
        role="switch"
        aria-checked={theme === 'dark'}
        aria-label="Dark mode"
        className="theme-toggle__switch"
        onClick={handleToggle}
      >
        <span className="theme-toggle__thumb" aria-hidden="true" />
      </button>
      <span className="theme-toggle__label">
        {theme === 'dark' ? 'Dark mode' : 'Light mode'}
        <small>{override ? 'Manual override' : 'Following system'}</small>
      </span>
    </div>
  )
}

export default ThemeToggle
