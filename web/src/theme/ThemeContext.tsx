import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { defaultThemeId, themes } from './themes'
import type { Theme } from './themes'

const STORAGE_KEY = 'dashboard-theme'

interface ThemeContextValue {
  theme: Theme
  themeId: string
  setThemeId: (id: string) => void
  availableThemes: Theme[]
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

function readStoredThemeId(): string {
  if (typeof window === 'undefined') return defaultThemeId
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored && themes.some((theme) => theme.id === stored) ? stored : defaultThemeId
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<string>(readStoredThemeId)

  const theme = useMemo(
    () => themes.find((candidate) => candidate.id === themeId) ?? themes[0],
    [themeId],
  )

  useEffect(() => {
    const root = document.documentElement
    for (const [key, value] of Object.entries(theme.tokens)) {
      root.style.setProperty(`--color-${key}`, value)
    }
    window.localStorage.setItem(STORAGE_KEY, theme.id)
  }, [theme])

  const value: ThemeContextValue = {
    theme,
    themeId,
    setThemeId,
    availableThemes: themes,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// Once a theme picker exists, call setThemeId(id) from it to switch themes at runtime.
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
