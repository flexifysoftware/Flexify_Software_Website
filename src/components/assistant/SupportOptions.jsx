import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { company } from '@/data/company'
import { ROUTES } from '@/data/navigation'

/** Support view inside the pop-up panel: call, WhatsApp, or open the Contact page. */
export default function SupportOptions() {
  return (
    <div className="p-4 flex flex-col gap-3">
      <p className="text-body-sm text-on-surface-variant">
        Connect directly with Flexify Software for project inquiries, technical consultations, or ongoing support.
      </p>

      <SupportLink href={company.phoneHref} icon="call" iconColor="text-tertiary" title="Call Engineering Desk">
        <span className="tabular-nums">{company.phoneDisplay}</span>
      </SupportLink>

      <SupportLink href={company.whatsappUrl} external icon="chat" iconColor="text-primary" title="WhatsApp Direct">
        Instant message on WhatsApp
      </SupportLink>

      <Link
        to={ROUTES.contact}
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-label-md transition-colors"
      >
        <span>Open Full Contact Page</span>
        <Icon name="arrow_forward" className="text-title-md" />
      </Link>
    </div>
  )
}

function SupportLink({ href, external = false, icon, iconColor, title, children }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="p-3 rounded-md bg-surface-container border border-outline-variant hover:border-tertiary flex items-center gap-3 transition-colors"
    >
      <span
        className={`w-9 h-9 bg-surface-container-high ${iconColor} inline-flex items-center justify-center shrink-0`}
      >
        <Icon name={icon} className="text-title-md" />
      </span>
      <div className="flex flex-col">
        <span className="text-label-md text-on-surface">{title}</span>
        <span className="text-body-sm text-on-surface-variant">{children}</span>
      </div>
    </a>
  )
}
