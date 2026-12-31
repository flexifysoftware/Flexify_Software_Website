import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import Spinner from '@/components/ui/Spinner'
import { company } from '@/data/company'
import JobCard from './JobCard'

const primaryPhone = company.phoneDisplay.split(' / ')[0] // "8554860795"

/**
 * "Current Openings" card. Shows one of four states:
 * loading → error (with retry) → list of jobs → honest empty state.
 */
export default function OpenPositions({ jobs, loading, error, onRetry, onApply }) {
  const hasJobs = !loading && !error && jobs?.length > 0
  const isEmpty = !loading && !error && !hasJobs

  return (
    <div className="p-7 rounded-lg bg-surface-container-low border border-outline-variant/70 flex flex-col gap-4">
      <span className="font-label text-label-md text-tertiary">OPEN OPPORTUNITIES</span>
      <h2 className="font-headline text-headline-md text-on-surface">Current Openings</h2>

      {loading && (
        <div className="flex items-center gap-3 text-body-sm text-on-surface-variant">
          <Spinner label="Loading open positions" />
          <span>Loading open positions…</span>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-start gap-2">
          <p className="text-body-sm text-error">{error.message}</p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 text-label-lg text-primary hover:text-tertiary transition-colors"
          >
            <Icon name="refresh" className="text-title-md" />
            <span>Try Again</span>
          </button>
        </div>
      )}

      {hasJobs && (
        <div className="flex flex-col gap-3">
          {jobs.map((job, index) => (
            <Reveal key={job.id} delay={index * 100}>
              <JobCard job={job} onApply={onApply} />
            </Reveal>
          ))}
        </div>
      )}

      <p className="text-body-md text-on-surface-variant text-pretty">
        Don&apos;t see a suitable opportunity? We&apos;re always interested in connecting with talented people.
      </p>

      {isEmpty && (
        <p className="text-body-sm text-outline">
          There are no published open positions at this moment. Submit a general application on the right or reach out
          directly via WhatsApp or phone so we can keep your profile on file for upcoming projects.
        </p>
      )}

      <div className="pt-2 flex flex-wrap gap-3">
        <Button href={company.whatsappUrl} external variant="subtle" size="sm">
          Message on WhatsApp
        </Button>
        <a
          href={company.phoneHref}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-container border border-outline-variant/60 text-on-surface-variant hover:text-on-surface transition-colors text-label-lg tabular-nums"
        >
          {primaryPhone}
        </a>
      </div>
    </div>
  )
}
