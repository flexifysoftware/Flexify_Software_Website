import { useCallback, useState } from 'react'
import { getInsights } from '@/api/contentApi'
import ErrorState from '@/components/common/ErrorState'
import LoadingState from '@/components/common/LoadingState'
import FilterTabs from '@/components/ui/FilterTabs'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import { insightCategories } from '@/data/insights'
import { useApi } from '@/hooks/useApi'
import ArticleCard from './ArticleCard'
import ArticleModal from './ArticleModal'

const TABS = [{ id: 'all', label: 'All Guides' }, ...insightCategories]

// Card labels cycle cyan → blue → violet in list order (like the design)
// and keep their color when the list is filtered.
const ACCENT_CYCLE = ['tertiary', 'primary', 'secondary']

const getCategoryLabel = (id) => insightCategories.find((category) => category.id === id)?.label ?? id

/**
 * Category filter + article grid (loaded from GET /insights) + the reading pop-up.
 * Cards rise into view one after another; cards that appear after a filter change animate in too.
 */
export default function ArticlesSection() {
  const { data: articles, loading, error, reload } = useApi(getInsights)
  const [activeCategory, setActiveCategory] = useState('all')
  const [openArticle, setOpenArticle] = useState(null)
  const closeArticle = useCallback(() => setOpenArticle(null), [])

  let content
  if (loading) {
    content = <LoadingState label="Loading guides…" />
  } else if (error) {
    content = <ErrorState error={error} onRetry={reload} />
  } else {
    const cards = articles
      .map((article, index) => ({ article, accent: ACCENT_CYCLE[index % ACCENT_CYCLE.length] }))
      .filter(({ article }) => activeCategory === 'all' || article.category === activeCategory)

    content =
      cards.length === 0 ? (
        <p className="py-24 text-center text-body-md text-on-surface-variant">
          New guides in this category are coming soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(({ article, accent }, index) => (
            <Reveal key={article.slug} delay={(index % 3) * 100}>
              <ArticleCard
                article={article}
                categoryLabel={getCategoryLabel(article.category)}
                accent={accent}
                onRead={() => setOpenArticle(article)}
              />
            </Reveal>
          ))}
        </div>
      )
  }

  return (
    <Section bordered={false} containerClassName="flex flex-col gap-10">
      <Reveal>
        <FilterTabs label="Insight categories" tabs={TABS} activeId={activeCategory} onChange={setActiveCategory} />
      </Reveal>
      {content}
      <ArticleModal
        article={openArticle}
        categoryLabel={openArticle ? getCategoryLabel(openArticle.category) : ''}
        onClose={closeArticle}
      />
    </Section>
  )
}
