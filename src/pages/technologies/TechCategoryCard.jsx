import Icon from '@/components/ui/Icon'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/** One technology category: icon + title + tag, then a grid of technology names. */
export default function TechCategoryCard({ category }) {
  return (
    <section className="h-full p-7 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Icon name={category.icon} className={cn('text-title-lg', accentText[category.accent])} />
          <h2 className="font-headline text-headline-md text-on-surface">{category.title}</h2>
        </div>
        <span className="font-label text-label-sm text-outline">{category.tag}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {category.items.map((item) => (
          <div
            key={item}
            className="p-3 bg-surface-container border border-outline-variant/40 text-title-md text-on-surface"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
