import { useEffect, useState, type ReactNode } from 'react'
import {
  getPreferredTheme,
  THEME_STORAGE_KEY,
  ThemeContext,
  type ThemeMode,
} from './theme-context'

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeMode>(getPreferredTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme: () => {
          setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
        },
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
