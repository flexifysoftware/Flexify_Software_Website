import Icon from '@/components/ui/Icon'
import { accentText } from '@/utils/accents'
import { cn } from '@/utils/cn'

/** One insight card. "Read Guide" opens the reading pop-up. */
export default function ArticleCard({ article, categoryLabel, accent, onRead }) {
  return (
    <article className="h-full p-6 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-3">
        <span className={cn('font-label text-label-sm uppercase', accentText[accent])}>
          {categoryLabel} · {article.type}
        </span>
        <h2 className="font-headline text-title-lg text-on-surface">{article.title}</h2>
        <p className="text-body-sm text-on-surface-variant">{article.excerpt}</p>
      </div>

      <button
        type="button"
        onClick={onRead}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-2 text-primary hover:text-tertiary text-label-lg w-fit transition-colors"
      >
        <span>Read {article.type}</span>
        <Icon name="arrow_forward" className="text-title-md" />
      </button>
    </article>
  )
}
