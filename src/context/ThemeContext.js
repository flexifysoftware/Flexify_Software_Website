import { createContext } from 'react'

/** Holds { theme, isDay, toggleTheme }. Provided by <ThemeProvider>, read with useTheme(). */
export const ThemeContext = createContext(null)
