import { useCallback, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '@/assets/images/logo.png'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { company } from '@/data/company'
import { mainNav, ROUTES } from '@/data/navigation'
import { cn } from '@/utils/cn'
import MobileMenu from './MobileMenu'
import ServicesMenu from './ServicesMenu'
import ThemeToggle from './ThemeToggle'

/** Sticky glass navbar shown on every page. */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobileMenu = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/60 transition-colors duration-state-change">
        <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary py-1"
          >
            <img
              src={logo}
              alt={`${company.name} Logo`}
              className="w-9 h-9 bg-inverse-surface p-1 object-contain shrink-0"
            />
            <span className="font-headline text-title-md text-on-surface tracking-tight">{company.name}</span>
          </Link>

          {/* Desktop links (1280px and wider) */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {mainNav.map((item) =>
              item.hasServicesMenu ? (
                <ServicesMenu key={item.to} />
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={({ isActive }) =>
                    cn(
                      'text-label-lg transition-colors',
                      isActive ? 'text-tertiary' : 'text-on-surface-variant hover:text-on-surface',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Button to={ROUTES.contact} size="sm" className="hidden sm:inline-flex">
              Let&apos;s Talk
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container-high border border-outline-variant text-on-surface"
            >
              <Icon name="menu" className="text-title-lg" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobileMenu} />
    </>
  )
}
