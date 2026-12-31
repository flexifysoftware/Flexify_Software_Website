import { Component, lazy, Suspense } from 'react'
import { cn } from '@/utils/cn'

/*
 * All 3D scenes of the website. Each one loads only when its page opens,
 * so three.js never slows down pages without 3D.
 *
 * Usage:  <Scene3D name="about" className="w-full h-64" />
 */
const SCENES = {
  hero: lazy(() => import('./scenes/HeroScene')),
  about: lazy(() => import('./scenes/AboutScene')),
  services: lazy(() => import('./scenes/ServicesScene')),
  ai: lazy(() => import('./scenes/AiEngineeringScene')),
  product: lazy(() => import('./scenes/ProductEngineeringScene')),
  enterprise: lazy(() => import('./scenes/EnterpriseScene')),
  cloud: lazy(() => import('./scenes/CloudDataScene')),
  partnerships: lazy(() => import('./scenes/PartnershipsScene')),
  technologies: lazy(() => import('./scenes/TechnologiesScene')),
  industries: lazy(() => import('./scenes/IndustriesScene')),
  portfolio: lazy(() => import('./scenes/PortfolioScene')),
  insights: lazy(() => import('./scenes/InsightsScene')),
  careers: lazy(() => import('./scenes/CareersScene')),
  contact: lazy(() => import('./scenes/ContactScene')),
}

export default function Scene3D({ name, className, ...sceneProps }) {
  const Scene = SCENES[name]
  if (!Scene) return null

  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <SceneErrorBoundary>
        <Suspense fallback={null}>
          <Scene {...sceneProps} />
        </Suspense>
      </SceneErrorBoundary>
    </div>
  )
}

/** If a device cannot run WebGL, hide the 3D scene instead of breaking the page. */
class SceneErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
