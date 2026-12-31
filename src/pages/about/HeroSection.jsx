import Scene3D from '@/components/three/Scene3D'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'

/** 1. "Who We Are." intro with the 3D company-identity cube. */
export default function HeroSection() {
  return (
    <Section containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <Eyebrow>About Flexify Software</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Who We Are.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Flexify Software is a technology and software engineering partner focused on building AI-native
            applications, scalable digital products, and resilient enterprise platforms.
          </p>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden"
      >
        <Scene3D name="about" className="w-full h-64" />
      </Reveal>
    </Section>
  )
}
