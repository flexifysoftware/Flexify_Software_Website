import Scene3D from '@/components/three/Scene3D'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/ui/Reveal'
import { company } from '@/data/company'
import { ROUTES } from '@/data/navigation'

/** 1. Full-width cinematic hero with the interactive 3D model. The text appears line by line. */
export default function HeroSection() {
  return (
    <section className="relative min-h-[86vh] flex items-center py-16 overflow-hidden bg-surface hero-ambient border-b border-outline-variant/60">
      <Container className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 relative z-10 flex flex-col gap-6">
          <Reveal>
            <Badge>{company.tagline}</Badge>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Engineering Digital Solutions for a Smarter Tomorrow.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
              We build scalable software, intelligent AI solutions and modern digital products that help businesses move
              forward.
            </p>
          </Reveal>
          <Reveal delay={300} className="flex flex-wrap items-center gap-4 pt-2">
            <Button to={ROUTES.contact} size="lg" icon="arrow_forward">
              Let&apos;s Build Your Solution
            </Button>
            <Button to={ROUTES.services} size="lg" variant="secondary">
              Explore Our Expertise
            </Button>
          </Reveal>
        </div>

        {/* Interactive 3D viewport */}
        <Reveal
          from="right"
          delay={150}
          className="lg:col-span-6 relative min-h-[380px] lg:min-h-[480px] rounded-xl bg-surface-container-low/60 border border-outline-variant overflow-hidden flex items-center justify-center"
        >
          <Scene3D name="hero" className="w-full h-[380px] lg:h-[480px]" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 px-4 py-3 rounded-md bg-surface-container/80 backdrop-blur-md border border-outline-variant pointer-events-none">
            <div className="flex items-center gap-2.5">
              <Icon name="hub" className="text-title-md text-tertiary" />
              <span className="font-label text-label-md text-on-surface">3D Neural &amp; Cloud Topology</span>
            </div>
            <span className="font-label text-label-sm text-primary">Interactive WebGL</span>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
