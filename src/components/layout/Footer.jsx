import { Link } from 'react-router-dom'
import logo from '@/assets/images/logo.png'
import { company } from '@/data/company'
import { footerQuickLinks, ROUTES } from '@/data/navigation'
import { services } from '@/data/services'

const currentYear = new Date().getFullYear()
const columnTitle = 'font-label text-label-md text-outline'
const footerLink = 'text-body-sm text-on-surface-variant hover:text-on-surface'

/** Site footer shown on every page. */
export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-14">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="inline-flex items-center gap-3">
              <img
                src={logo}
                alt={`${company.name} Logo`}
                className="w-8 h-8 bg-inverse-surface p-0.5 object-contain shrink-0"
              />
              <span className="font-headline text-title-lg text-on-surface">{company.name}</span>
            </div>
            <p className="text-body-sm text-on-surface-variant max-w-xs">{company.shortDescription}</p>
            <span className="font-label text-label-md text-tertiary">{company.tagline}</span>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2 flex flex-col gap-2.5">
            <span className={columnTitle}>QUICK LINKS</span>
            {footerQuickLinks.map((link) => (
              <Link key={link.to} to={link.to} className={footerLink}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className={columnTitle}>SERVICES</span>
            {services.map((service) => (
              <Link key={service.slug} to={ROUTES.service(service.slug)} className={footerLink}>
                {service.title}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className={columnTitle}>CONNECT</span>
            <a
              href={company.phoneHref}
              className="text-body-sm text-on-surface-variant hover:text-tertiary tabular-nums"
            >
              {company.phoneDisplay}
            </a>
            <a
              href={company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-on-surface-variant hover:text-tertiary"
            >
              WhatsApp Direct
            </a>
            <span className="text-body-sm text-outline">{company.website}</span>
            <Link to={ROUTES.contact} className="text-body-sm text-primary hover:text-tertiary">
              Contact Us →
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-body-sm text-outline">
            © {currentYear} {company.legalName} All rights reserved.
          </span>
          <span className="text-body-sm text-outline">{company.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
