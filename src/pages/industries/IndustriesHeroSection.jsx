import Scene3D from '@/components/three/Scene3D'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

/** Hero: heading on the left, 3D industry globe on the right. */
export default function IndustriesHeroSection() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-b border-outline-variant/40 bg-[radial-gradient(ellipse_at_top_right,rgba(22,139,255,0.14),transparent_60%)]"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <Eyebrow>Domain Expertise</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Industries We Serve.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            We design and engineer software tailored to domain workflows, regulatory requirements, and real-world
            operational constraints across ten key sectors.
          </p>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/70 overflow-hidden"
      >
        <Scene3D name="industries" className="w-full h-64" />
      </Reveal>
    </Section>
  )
}
