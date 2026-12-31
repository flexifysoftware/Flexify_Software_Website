import { cn } from '@/utils/cn'

/**
 * Google Material Symbols icon.
 * Find icon names at https://fonts.google.com/icons
 *
 *   <Icon name="arrow_forward" className="text-title-md text-tertiary" />
 */
export default function Icon({ name, className, filled = false }) {
  return (
    <span
      className={cn('material-symbols-outlined', className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
