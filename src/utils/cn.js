/**
 * Joins CSS class names and skips empty values.
 *   cn('px-4', isActive && 'text-tertiary', className)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
