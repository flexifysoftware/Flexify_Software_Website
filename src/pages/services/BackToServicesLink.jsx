import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { ROUTES } from '@/data/navigation'

/**
 * "← ALL SERVICES" link at the top of each service page.
 * `withIcon` shows an arrow icon instead of the "←" text arrow.
 */
export default function BackToServicesLink({ withIcon = false }) {
  return (
    <Link
      to={ROUTES.services}
      className="flex items-center gap-2 font-label text-label-md text-tertiary hover:underline w-fit"
    >
      {withIcon ? (
        <>
          <Icon name="arrow_back" className="text-title-md" />
          <span>ALL SERVICES</span>
        </>
      ) : (
        '← ALL SERVICES'
      )}
    </Link>
  )
}
