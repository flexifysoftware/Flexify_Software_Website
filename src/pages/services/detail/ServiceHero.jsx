import Scene3D from '@/components/three/Scene3D'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { cn } from '@/utils/cn'
import BackToServicesLink from '../BackToServicesLink'

/** Top of a service page: back link, title, intro text and the service's 3D scene. */
export default function ServiceHero({ service }) {
  const { detail } = service

  return (
    <Section containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7 flex flex-col gap-5">
        <Reveal>
          <BackToServicesLink />
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface">{service.title}</h1>
        </Reveal>
        <Reveal delay={200}>
          <p className={cn('text-body-lg text-on-surface-variant', detail.introWidth)}>{detail.intro}</p>
        </Reveal>
      </div>

      <Reveal
        from="right"
        delay={150}
        className="lg:col-span-5 rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden"
      >
        <Scene3D name={detail.scene} className={cn('w-full', detail.sceneHeight)} />
      </Reveal>
    </Section>
  )
}
