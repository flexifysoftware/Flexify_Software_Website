import TestimonialCard from '@/components/common/TestimonialCard'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import TextLink from '@/components/ui/TextLink'
import TiltCard from '@/components/ui/TiltCard'
import { ROUTES } from '@/data/navigation'
import { projects } from '@/data/portfolio'
import { testimonials } from '@/data/testimonials'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

const featuredProjects = projects.filter((project) => project.featured)

/** 5. Featured portfolio work + verified client quotes. Cards rise into view one after another. */
export default function FeaturedWorkSection() {
  return (
    <Section containerClassName="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Featured Showcases"
        title="Turning Complex Ideas Into Digital Products."
        action={<TextLink to={ROUTES.portfolio}>View Full Portfolio</TextLink>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 100}>
            <TiltCard
              to={ROUTES.portfolio}
              className="block h-full rounded-lg bg-surface-container border border-outline-variant overflow-hidden hover:border-primary"
            >
              <img src={project.image} alt={project.imageAlt} loading="lazy" className="w-full h-44 object-cover" />
              <div className="p-5 flex flex-col gap-2">
                <span className={cn('font-label text-label-md', accentText[project.labelAccent ?? 'tertiary'])}>
                  {project.label}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.id} delay={index * 100}>
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
