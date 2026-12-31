import Icon from '@/components/ui/Icon'

/** One open position (see the job shape in src/data/careers.js). */
export default function JobCard({ job, onApply }) {
  return (
    <article className="p-5 rounded-md bg-surface-container border border-outline-variant/60 hover:border-tertiary/60 transition-colors flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          {job.department && <span className="font-label text-label-sm text-tertiary uppercase">{job.department}</span>}
          <h3 className="font-headline text-title-md text-on-surface">{job.title}</h3>
        </div>
        {job.type && (
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface-variant">
            {job.type}
          </span>
        )}
      </div>

      {job.summary && <p className="text-body-sm text-on-surface-variant">{job.summary}</p>}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm text-outline">
        {job.location && (
          <span className="inline-flex items-center gap-1.5">
            <Icon name="location_on" className="text-title-md" />
            {job.location}
          </span>
        )}
        {job.experience && (
          <span className="inline-flex items-center gap-1.5">
            <Icon name="work_history" className="text-title-md" />
            {job.experience}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => onApply(job)}
        className="inline-flex items-center gap-2 w-fit text-label-lg text-primary hover:text-tertiary transition-colors"
      >
        <span>Apply for This Role</span>
        <Icon name="arrow_forward" className="text-title-md" />
      </button>
    </article>
  )
}
