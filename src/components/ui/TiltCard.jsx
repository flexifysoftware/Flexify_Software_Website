import { Link } from 'react-router-dom'
import { useTilt } from '@/hooks/useTilt'
import { cn } from '@/utils/cn'

/**
 * Card that tilts in 3D as the mouse moves over it.
 * Pass `to` to make the whole card a link.
 *
 *   <TiltCard to="/services/ai-engineering" className="p-7 rounded-lg ...">...</TiltCard>
 */
export default function TiltCard({ to, className, children, ...props }) {
  const tilt = useTilt()
  const classes = cn('service-tilt group', className)

  if (to) {
    return (
      <Link to={to} className={classes} {...tilt} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <div className={classes} {...tilt} {...props}>
      {children}
    </div>
  )
}
