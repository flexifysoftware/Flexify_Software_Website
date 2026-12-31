import { useContext } from 'react'
import { ThemeContext } from '@/context/ThemeContext'

/** Read the current theme anywhere: const { theme, isDay, toggleTheme } = useTheme() */
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>')
  return context
}
