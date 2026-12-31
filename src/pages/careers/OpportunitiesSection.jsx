import { useState } from 'react'
import { getJobOpenings } from '@/api/careersApi'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { careerAreas } from '@/data/careers'
import { useApi } from '@/hooks/useApi'
import ApplicationForm from './ApplicationForm'
import OpenPositions from './OpenPositions'

/** 5. Open positions (loaded from the API, slide in from the left) + the application form (from the right). */
export default function OpportunitiesSection() {
  const jobs = useApi(getJobOpenings)
  const [selectedJob, setSelectedJob] = useState(null)

  // Dropdown choices: open job titles first, then the general career areas (no duplicates).
  const jobTitles = (jobs.data ?? []).map((job) => job.title)
  const positions = [...new Set([...jobTitles, ...careerAreas.map((area) => area.title)])]

  // "Apply" on a job card: pre-fill the form with that job and scroll to it.
  function handleApply(job) {
    setSelectedJob(job)
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Section
      id="opportunities"
      tone="lowest"
      bordered={false}
      className="border-t border-outline-variant/40"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
    >
      <Reveal from="left" className="lg:col-span-5 flex flex-col gap-6">
        <OpenPositions
          jobs={jobs.data}
          loading={jobs.loading}
          error={jobs.error}
          onRetry={jobs.reload}
          onApply={handleApply}
        />
      </Reveal>

      {/* `key` restarts the form when a different job is chosen, so it opens pre-filled. */}
      <ApplicationForm key={selectedJob?.id ?? 'general'} positions={positions} selectedJob={selectedJob} />
    </Section>
  )
}
