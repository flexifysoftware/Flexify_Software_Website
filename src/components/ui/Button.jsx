import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import Icon from './Icon'

const VARIANTS = {
  // Solid blue button: main actions ("Let's Talk", "Send Project Inquiry")
  primary: 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary',
  // Glass button with a border: secondary actions ("Explore Our Expertise")
  secondary:
    'bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface hover:border-tertiary hover:text-tertiary',
  // Subtle filled button (theme toggle, small tools)
  subtle:
    'bg-surface-container-high border border-outline-variant text-on-surface hover:border-tertiary hover:text-tertiary',
}

const SIZES = {
  sm: 'px-5 py-2.5',
  md: 'px-6 py-3',
  lg: 'px-6 py-3.5',
}

/**
 * One button component for the whole site.
 *
 *   <Button to="/contact">Let's Talk</Button>                     → internal page link
 *   <Button href="https://wa.me/..." external>WhatsApp</Button>    → external link
 *   <Button type="submit" icon="send">Send</Button>                → real <button>
 */
export default function Button({
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 text-label-lg transition-colors',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANTS[variant],
    SIZES[size],
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} className="text-title-md" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
