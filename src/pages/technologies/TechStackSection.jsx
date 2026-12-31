import Button from '@/components/ui/Button'
import FilterTabs from '@/components/ui/FilterTabs'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { ROUTES } from '@/data/navigation'
import { technologyCategories, technologyTabs } from '@/data/technologies'
import TechCategoryCard from './TechCategoryCard'

/**
 * Filter tabs + the eight technology category cards + call to action.
 * Cards rise into view one after another; cards that appear after a filter change animate in too.
 */
export default function TechStackSection({ activeCategory, onCategoryChange }) {
  // "All Categories" shows every card; any other tab shows only its own card.
  const visibleCategories =
    activeCategory === 'all'
      ? technologyCategories
      : technologyCategories.filter((category) => category.id === activeCategory)

  return (
    <Section bordered={false} containerClassName="flex flex-col gap-10">
      <Reveal>
        <FilterTabs
          label="Technology categories"
          tabs={technologyTabs}
          activeId={activeCategory}
          onChange={onCategoryChange}
        />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleCategories.map((category, index) => (
          <Reveal key={category.id} delay={(index % 2) * 100}>
            <TechCategoryCard category={category} />
          </Reveal>
        ))}
      </div>

      {/* Call to action */}
      <Reveal
        from="zoom"
        className="p-8 rounded-lg bg-surface-container border border-outline-variant/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-on-surface">Need Architecture Guidance on Your Stack?</h2>
          <p className="text-body-md text-on-surface-variant">
            Our engineers can help you evaluate trade-offs and design a clean, maintainable foundation.
          </p>
        </div>
        <Button to={ROUTES.contact} icon="arrow_forward" className="shrink-0">
          Talk to an Architect
        </Button>
      </Reveal>
    </Section>
  )
}
