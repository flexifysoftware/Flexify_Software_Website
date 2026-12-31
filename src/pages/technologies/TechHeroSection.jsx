import Scene3D from '@/components/three/Scene3D'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

/** Hero: heading on the left, interactive 3D tech constellation on the right. */
export default function TechHeroSection({ activeCategory }) {
  return (
    <Section
      tone="lowest"
      bordered={false}
      className="border-b border-outline-variant/40 bg-[radial-gradient(ellipse_at_top_right,rgba(25,198,232,0.12),transparent_60%)]"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <Eyebrow>Technology Ecosystem</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Modern Stacks Engineered for Reliability.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            We select proven languages, frameworks, AI runtimes, and cloud platforms based on your product&apos;s scale,
            latency, and maintainability requirements.
          </p>
        </Reveal>
      </div>

      {/* The 3D scene recolors and spins when a filter tab is clicked. */}
      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/70 overflow-hidden"
      >
        <Scene3D name="technologies" activeCategory={activeCategory} className="w-full h-64" />
      </Reveal>
    </Section>
  )
}
