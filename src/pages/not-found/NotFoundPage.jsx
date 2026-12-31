import PageMeta from '@/components/common/PageMeta'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { ROUTES } from '@/data/navigation'

/** Shown for any address that does not exist (404). */
export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" />
      <Section
        bordered={false}
        className="hero-ambient min-h-[70vh] flex items-center"
        containerClassName="w-full flex flex-col items-start gap-5"
      >
        <Reveal>
          <Eyebrow>Error 404</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            This Page Does Not Exist.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-prose">
            The link may be broken or the page may have moved. Head back home or explore our services.
          </p>
        </Reveal>
        <Reveal delay={300} className="flex flex-wrap items-center gap-4 pt-2">
          <Button to={ROUTES.home} size="lg" icon="arrow_forward">
            Back to Home
          </Button>
          <Button to={ROUTES.services} size="lg" variant="secondary">
            Explore Our Expertise
          </Button>
        </Reveal>
      </Section>
    </>
  )
}
