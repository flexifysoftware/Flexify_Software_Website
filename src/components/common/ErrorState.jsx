import Button from '@/components/ui/Button'

/** Error box with a "Try Again" button, shown when an API request fails. */
export default function ErrorState({ error, onRetry }) {
  return (
    <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col items-start gap-4">
      <p className="text-body-md text-on-surface-variant">
        {error?.message || 'Something went wrong. Please try again.'}
      </p>
      {onRetry && (
        <Button variant="subtle" size="sm" icon="refresh" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  )
}
