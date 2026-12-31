import Icon from '@/components/ui/Icon'
import { useTheme } from '@/hooks/useTheme'

/** "☀ Day" / "☾ Night" switch in the navbar. */
export default function ThemeToggle() {
  const { isDay, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDay}
      aria-label={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-surface-container-high border border-outline-variant text-on-surface hover:border-tertiary hover:text-tertiary transition-colors text-label-md"
    >
      <Icon name={isDay ? 'dark_mode' : 'light_mode'} className="text-title-md text-tertiary" />
      <span className="hidden sm:inline">{isDay ? 'Night' : 'Day'}</span>
    </button>
  )
}
