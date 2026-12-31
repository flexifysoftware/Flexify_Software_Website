import Scene3D from '@/components/three/Scene3D'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import BackToServicesLink from '../BackToServicesLink'

/** Partnerships hero with a soft blue glow and the linked-rings 3D scene. */
export default function PartnershipsHero() {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-b border-outline-variant/40 bg-[radial-gradient(ellipse_at_top_right,rgba(22,139,255,0.14),transparent_60%)]"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <BackToServicesLink withIcon />
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Technology Partnerships
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Extend your engineering capacity with senior developers, technical architects, and long-term product teams
            aligned to your roadmap and delivery standards.
          </p>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/70 overflow-hidden"
      >
        <Scene3D name="partnerships" className="w-full h-64" />
      </Reveal>
    </Section>
  )
}
