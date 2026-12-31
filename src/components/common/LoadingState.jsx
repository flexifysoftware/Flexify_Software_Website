import Spinner from '@/components/ui/Spinner'

/** Centered spinner + text, shown while a list loads from the API. */
export default function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-24 text-body-md text-on-surface-variant">
      <Spinner label={label} />
      <span>{label}</span>
    </div>
  )
}
