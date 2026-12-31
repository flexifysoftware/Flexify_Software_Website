import { useCallback, useState } from 'react'
import { getProjects } from '@/api/contentApi'
import ErrorState from '@/components/common/ErrorState'
import LoadingState from '@/components/common/LoadingState'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { useApi } from '@/hooks/useApi'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

/** Grid of capability showcases (loaded from GET /portfolio, rising into view one by one) and the detail pop-up. */
export default function ShowcaseSection() {
  const { data: projects, loading, error, reload } = useApi(getProjects)
  const [selectedProject, setSelectedProject] = useState(null)
  const closeModal = useCallback(() => setSelectedProject(null), [])

  let content
  if (loading) {
    content = <LoadingState label="Loading showcases…" />
  } else if (error) {
    content = <ErrorState error={error} onRetry={reload} />
  } else if (projects.length === 0) {
    content = (
      <p className="py-24 text-center text-body-md text-on-surface-variant">
        New capability showcases are coming soon.
      </p>
    )
  } else {
    content = (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 100}>
            <ProjectCard project={project} onViewDetails={() => setSelectedProject(project)} />
          </Reveal>
        ))}
      </div>
    )
  }

  return (
    <Section bordered={false} containerClassName="flex flex-col gap-12">
      {content}
      <ProjectModal project={selectedProject} onClose={closeModal} />
    </Section>
  )
}
