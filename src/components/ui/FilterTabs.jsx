import { cn } from '@/utils/cn'

/**
 * Row of filter tabs (Technologies + Insights pages).
 *
 *   <FilterTabs
 *     label="Technology categories"
 *     tabs={[{ id: 'all', label: 'All Categories' }, { id: 'frontend', label: 'Frontend' }]}
 *     activeId={active}
 *     onChange={setActive}
 *   />
 */
export default function FilterTabs({ label, tabs, activeId, onChange, className }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        'flex flex-wrap items-center gap-2 p-1.5 rounded-md bg-surface-container-low border border-outline-variant/50 w-fit',
        className,
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'px-4 py-2 text-label-lg transition-colors',
              isActive
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high',
            )}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
