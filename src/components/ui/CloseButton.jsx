import { cn } from '@/utils/cn'
import Icon from './Icon'

const SIZES = { sm: 'w-8 h-8', md: 'w-9 h-9' }

/** Square "×" button used in drawers, modals and pop-ups. */
export default function CloseButton({ label = 'Close', size = 'md', className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'inline-flex items-center justify-center bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface transition-colors shrink-0',
        SIZES[size],
        className,
      )}
      {...props}
    >
      <Icon name="close" className="text-title-md" />
    </button>
  )
}
