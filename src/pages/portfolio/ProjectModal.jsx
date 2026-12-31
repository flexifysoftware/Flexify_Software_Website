import Button from '@/components/ui/Button'
import CloseButton from '@/components/ui/CloseButton'
import Modal from '@/components/ui/Modal'
import { ROUTES } from '@/data/navigation'

/** Pop-up with the full details of one showcase. Shown while `project` is set. */
export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <Modal open onClose={onClose} labelledBy="project-modal-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-label text-label-md text-tertiary uppercase">
            Capability Showcase · {project.domain}
          </span>
          <h2 id="project-modal-title" className="font-headline text-headline-md text-on-surface mt-1">
            {project.showcaseTitle || project.title}
          </h2>
        </div>
        <CloseButton label="Close project details" onClick={onClose} />
      </div>

      <p className="text-body-md text-on-surface-variant text-pretty">{project.overview}</p>

      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-primary">KEY CAPABILITIES</span>
        <ul className="list-disc pl-5 text-body-sm text-on-surface-variant flex flex-col gap-1.5">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-4">
        <span className="font-label text-label-sm text-outline">{project.stack.join(' · ')}</span>
        <Button to={ROUTES.contact} size="sm" className="shrink-0">
          Request Similar Build
        </Button>
      </div>
    </Modal>
  )
}
