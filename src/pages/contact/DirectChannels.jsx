import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import { company } from '@/data/company'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const NEXT_STEPS = [
  'We review your inquiry and technical context.',
  'We schedule a focused discovery call with an engineering lead.',
  'You receive a clear scope, architecture outline, and timeline.',
]

/** Right column: phone, WhatsApp and website, plus "What happens next". Slides in from the right. */
export default function DirectChannels() {
  return (
    <Reveal as="aside" from="right" delay={100} className="lg:col-span-5 flex flex-col gap-6">
      <div className="p-7 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col gap-5">
        <span className="font-label text-label-md text-tertiary">DIRECT CHANNELS</span>
        <h2 className="font-headline text-headline-md text-on-surface">Reach Flexify Software Directly.</h2>

        <div className="flex flex-col gap-4">
          <Channel href={company.phoneHref} icon="call" accent="tertiary" label="PHONE" valueClassName="tabular-nums">
            {company.phoneDisplay}
          </Channel>
          <Channel href={company.whatsappUrl} external icon="chat" accent="primary" label="WHATSAPP DIRECT">
            Start a WhatsApp Conversation
          </Channel>
          <Channel icon="language" accent="secondary" label="WEBSITE">
            {company.website}
          </Channel>
        </div>
      </div>

      <div className="p-7 rounded-lg bg-surface-container border border-outline-variant/50 flex flex-col gap-2">
        <span className="font-label text-label-md text-primary">WHAT HAPPENS NEXT</span>
        <p className="text-body-sm text-on-surface-variant text-pretty">
          {NEXT_STEPS.map((step, index) => (
            <span key={step} className="block">
              {index + 1}. {step}
            </span>
          ))}
        </p>
      </div>
    </Reveal>
  )
}

// Border color on hover, matching each channel's icon color.
const HOVER_BORDER = {
  primary: 'hover:border-primary/60',
  tertiary: 'hover:border-tertiary/60',
}

/** One contact row. With `href` it is a link; without it, plain information. */
function Channel({ href, external = false, icon, accent, label, valueClassName, children }) {
  const content = (
    <>
      <Icon name={icon} className={cn('text-title-lg', accentText[accent])} />
      <div>
        <div className="font-label text-label-sm text-outline">{label}</div>
        <div className={cn('text-title-md text-on-surface', valueClassName)}>{children}</div>
      </div>
    </>
  )
  const baseClasses = 'p-4 rounded-md bg-surface-container border border-outline-variant/40 flex items-center gap-4'

  if (!href) return <div className={baseClasses}>{content}</div>

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(baseClasses, HOVER_BORDER[accent], 'transition-colors')}
    >
      {content}
    </a>
  )
}
