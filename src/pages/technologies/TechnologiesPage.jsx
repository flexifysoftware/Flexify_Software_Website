import { useState } from 'react'
import PageMeta from '@/components/common/PageMeta'
import TechHeroSection from './TechHeroSection'
import TechStackSection from './TechStackSection'

/**
 * Technologies page.
 * The selected filter tab lives here because two sections use it:
 * the 3D scene (changes color) and the category cards (shows only that category).
 */
export default function TechnologiesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <>
      <PageMeta
        title="Technologies"
        description="Explore Flexify Software's technology ecosystem across programming languages, frontend, backend, mobile, AI & ML, databases, cloud, and DevOps."
      />
      <TechHeroSection activeCategory={activeCategory} />
      <TechStackSection activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
    </>
  )
}
