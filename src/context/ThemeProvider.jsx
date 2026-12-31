import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './ThemeContext'

/**
 * Night / Day theme for the whole website.
 *
 * - Night mode is the default design.
 * - Day mode adds the `day-mode` class to <html>; the colors change in
 *   src/styles/index.css.
 * - The choice is saved in localStorage so it is remembered next visit.
 */
const STORAGE_KEY = 'flexify-theme'

function getSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'day' ? 'day' : 'night'
  } catch {
    return 'night'
  }
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getSavedTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('day-mode', theme === 'day')
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Private browsing can block localStorage. The theme still works for this visit.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'day' ? 'night' : 'day'))
  }, [])

  const value = useMemo(() => ({ theme, isDay: theme === 'day', toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
