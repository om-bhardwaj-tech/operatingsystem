import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ThemeMode = 'light' | 'dark' | 'system'
export type Palette = 'indigo' | 'emerald' | 'rose' | 'amber'
export const PALETTES: Palette[] = ['indigo', 'emerald', 'rose', 'amber']

interface ThemeState {
  mode: ThemeMode
  palette: Palette
  resolved: 'light' | 'dark'
  setMode: (m: ThemeMode) => void
  setPalette: (p: Palette) => void
}

const KEY = 'eduos.theme'
const ThemeContext = createContext<ThemeState | null>(null)

function load(): { mode: ThemeMode; palette: Palette } {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const p = JSON.parse(raw)
      if (['light', 'dark', 'system'].includes(p.mode) && PALETTES.includes(p.palette)) return p
    }
  } catch { /* storage unavailable: fall back to defaults */ }
  return { mode: 'system', palette: 'indigo' }
}

const systemDark = () => typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(load)
  const [sysDark, setSysDark] = useState(systemDark)

  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const on = () => setSysDark(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const resolved: 'light' | 'dark' = prefs.mode === 'system' ? (sysDark ? 'dark' : 'light') : prefs.mode

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolved === 'dark')
    root.dataset.palette = prefs.palette
    try { localStorage.setItem(KEY, JSON.stringify(prefs)) } catch { /* ignore */ }
  }, [resolved, prefs])

  const setMode = useCallback((mode: ThemeMode) => setPrefs((p) => ({ ...p, mode })), [])
  const setPalette = useCallback((palette: Palette) => setPrefs((p) => ({ ...p, palette })), [])
  const value = useMemo(() => ({ ...prefs, resolved, setMode, setPalette }), [prefs, resolved, setMode, setPalette])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
