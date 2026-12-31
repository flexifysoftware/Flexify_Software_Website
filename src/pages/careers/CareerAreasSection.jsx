import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { careerAreas } from '@/data/careers'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'
import CareersHeading from './CareersHeading'

/** 4. The eight engineering disciplines (capability areas, not open vacancies), appearing one by one. */
export default function CareerAreasSection() {
  return (
    <Section bordered={false} containerClassName="flex flex-col gap-10">
      <CareersHeading
        eyebrow="Engineering Disciplines"
        accent="primary"
        title="Career Areas at Flexify"
        description="These represent our core engineering capability areas rather than currently open vacancies."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {careerAreas.map((area, index) => (
          <Reveal
            key={area.title}
            delay={(index % 4) * 100}
            className="p-5 rounded-md bg-surface-container-low border border-outline-variant/60 flex flex-col gap-2"
          >
            <span className={cn('font-label text-label-sm', accentText[area.accent])}>
              CATEGORY {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-headline text-title-md text-on-surface">{area.title}</h3>
            <p className="text-body-sm text-on-surface-variant">{area.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
