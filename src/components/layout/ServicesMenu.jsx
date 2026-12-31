import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { ROUTES } from '@/data/navigation'
import { services } from '@/data/services'
import { cn } from '@/utils/cn'

/** "Services ▾" item in the desktop navbar with its dropdown of all services. */
export default function ServicesMenu() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <NavLink
        to={ROUTES.services}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={close}
        className={({ isActive }) =>
          cn(
            'inline-flex items-center gap-1 text-label-lg transition-colors py-2',
            isActive ? 'text-tertiary' : 'text-on-surface-variant hover:text-on-surface',
          )
        }
      >
        <span>Services</span>
        <Icon name="expand_more" className="text-title-md" />
      </NavLink>

      {open && (
        <div className="grid grid-cols-1 gap-1 absolute left-0 top-full w-80 p-3 rounded-md bg-surface-container-low/95 backdrop-blur-md border border-outline-variant shadow-xl z-50">
          <Link
            to={ROUTES.services}
            onClick={close}
            className="px-3 py-2 hover:bg-surface-container-high text-label-lg text-tertiary"
          >
            All Services Overview
          </Link>
          {services.map((service) => (
            <Link
              key={service.slug}
              to={ROUTES.service(service.slug)}
              onClick={close}
              className="px-3 py-2 hover:bg-surface-container-high text-body-sm text-on-surface"
            >
              {service.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
