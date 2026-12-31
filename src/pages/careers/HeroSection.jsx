import Scene3D from '@/components/three/Scene3D'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

/** 1. "Build Your Future With Flexify." intro with the 3D team network. */
export default function HeroSection() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-b border-outline-variant/40 bg-[radial-gradient(ellipse_at_top_right,rgba(25,198,232,0.12),transparent_60%)]"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <Eyebrow>Careers at Flexify Software</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Build Your Future With Flexify.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Join an engineering-led team building intelligent AI applications, scalable cloud platforms, and
            high-reliability digital products for ambitious businesses.
          </p>
        </Reveal>
        <Reveal delay={300} className="pt-2">
          {/* Jumps down to the openings + application form at the bottom of the page */}
          <Button href="#opportunities" icon="arrow_downward">
            Explore Opportunities
          </Button>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/70 overflow-hidden"
      >
        <Scene3D name="careers" className="w-full h-64" />
      </Reveal>
    </Section>
  )
}
