import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import Icon from './Icon'

/**
 * Blue text link with an arrow: "View All Services →"
 *
 *   <TextLink to="/services">View All Services</TextLink>
 */
export default function TextLink({ to, icon = 'arrow_forward', className, children }) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2 text-primary hover:text-tertiary text-label-lg transition-colors',
        className,
      )}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} className="text-title-md" />}
    </Link>
  )
}
