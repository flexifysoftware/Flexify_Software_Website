import Button from '@/components/ui/Button'
import CloseButton from '@/components/ui/CloseButton'
import Modal from '@/components/ui/Modal'
import { ROUTES } from '@/data/navigation'

/** Reading pop-up for one guide. Shown while `article` is set. */
export default function ArticleModal({ article, categoryLabel, onClose }) {
  if (!article) return null

  return (
    <Modal open onClose={onClose} labelledBy="article-modal-title">
      {/* This wrapper keeps the design's 16px spacing (the Modal panel itself uses 20px). */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-tertiary uppercase">
              {categoryLabel} · {article.type}
            </span>
            <h2 id="article-modal-title" className="font-headline text-headline-md text-on-surface mt-1">
              {article.title}
            </h2>
          </div>
          <CloseButton label="Close guide" onClick={onClose} />
        </div>

        <div className="text-body-md text-on-surface-variant flex flex-col gap-3 text-pretty">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between gap-4">
          <span className="text-body-sm text-outline">{article.author}</span>
          <Button to={ROUTES.contact} size="sm" className="shrink-0">
            Discuss With Us
          </Button>
        </div>
      </div>
    </Modal>
  )
}
