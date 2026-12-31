import Icon from '@/components/ui/Icon'

/** One capability showcase card. "View Details" opens the detail pop-up. */
export default function ProjectCard({ project, onViewDetails }) {
  return (
    <article className="h-full rounded-lg bg-surface-container-low border border-outline-variant/50 overflow-hidden flex flex-col justify-between">
      <div>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-52 object-cover border-b border-outline-variant/40"
        />
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-tertiary">CAPABILITY SHOWCASE</span>
            <span className="font-label text-label-sm text-outline uppercase">{project.domain}</span>
          </div>
          <h2 className="font-headline text-title-lg text-on-surface">{project.showcaseTitle || project.title}</h2>
          <p className="text-body-sm text-on-surface-variant">{project.summary}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-surface-container text-label-sm text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-outline-variant/30">
        <button
          type="button"
          onClick={onViewDetails}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-2 text-primary hover:text-tertiary text-label-lg transition-colors"
        >
          <span>View Details</span>
          <Icon name="arrow_forward" className="text-title-md" />
        </button>
      </div>
    </article>
  )
}
