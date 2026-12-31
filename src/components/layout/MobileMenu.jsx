import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import Button from '@/components/ui/Button'
import CloseButton from '@/components/ui/CloseButton'
import { company } from '@/data/company'
import { mainNav, ROUTES } from '@/data/navigation'
import { services } from '@/data/services'
import { cn } from '@/utils/cn'

/** Slide-in menu for phones and tablets (below 1280px). */
export default function MobileMenu({ open, onClose }) {
  // Escape key closes the menu; the page behind does not scroll while it is open.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const linkClass = ({ isActive }) =>
    cn('py-2 text-title-md', isActive ? 'text-tertiary' : 'text-on-surface-variant hover:text-on-surface')

  return (
    <div
      id="mobile-drawer"
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="absolute inset-0 bg-scrim/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <nav className="animate-surface-enter relative ml-auto w-80 max-w-full h-full bg-surface-container-low border-l border-outline-variant p-6 flex flex-col justify-between gap-6 overflow-y-auto">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
            <span className="font-headline text-title-md text-on-surface">{company.name}</span>
            <CloseButton label="Close navigation menu" onClick={onClose} />
          </div>

          <div className="flex flex-col gap-2">
            {mainNav.map((item) =>
              item.hasServicesMenu ? (
                <div key={item.to} className="flex flex-col gap-2">
                  <NavLink to={ROUTES.services} end onClick={onClose} className={linkClass}>
                    Services Overview
                  </NavLink>
                  <div className="pl-4 border-l border-outline-variant flex flex-col gap-1.5">
                    {services.map((service) => (
                      <NavLink
                        key={service.slug}
                        to={ROUTES.service(service.slug)}
                        onClick={onClose}
                        className={({ isActive }) =>
                          cn(
                            'py-1 text-body-sm hover:text-tertiary',
                            isActive ? 'text-tertiary' : 'text-on-surface-variant',
                          )
                        }
                      >
                        {service.title}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  onClick={onClose}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </div>
        </div>

        <Button to={ROUTES.contact} onClick={onClose}>
          Let&apos;s Talk
        </Button>
      </nav>
    </div>
  )
}
