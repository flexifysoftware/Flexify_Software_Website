import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { testimonials } from '@/data/testimonials'

/** "What Business Leaders Say" — verified client quotes from src/data/testimonials.js. They rise into view on scroll. */
export default function ClientFeedbackSection() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-t border-outline-variant/30"
      containerClassName="flex flex-col gap-10"
    >
      <Reveal className="flex flex-col gap-2 max-w-2xl">
        <Eyebrow>Verified Client Feedback</Eyebrow>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          What Business Leaders Say.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial, index) => (
          <Reveal
            as="blockquote"
            key={testimonial.id}
            delay={index * 100}
            className="p-7 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col justify-between gap-6"
          >
            <p className="text-body-md text-on-surface text-pretty">&quot;{testimonial.quote}&quot;</p>
            <footer>
              <div className="font-headline text-title-md text-on-surface">{testimonial.name}</div>
              <div className="text-body-sm text-outline">
                {testimonial.role}, {testimonial.company} · {testimonial.industry}
              </div>
            </footer>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
