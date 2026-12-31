import Scene3D from '@/components/three/Scene3D'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

/** Services overview hero: heading on the left, 3D crystal on the right. */
export default function ServicesHero() {
  return (
    <Section containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7 flex flex-col gap-4">
        <Reveal>
          <Eyebrow>Services Overview</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface">
            Engineering Services Built for Scale.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-2xl">
            Select a practice below to inspect full capabilities, architecture approach, and business applications.
          </p>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden"
      >
        <Scene3D name="services" className="w-full h-56" />
      </Reveal>
    </Section>
  )
}
