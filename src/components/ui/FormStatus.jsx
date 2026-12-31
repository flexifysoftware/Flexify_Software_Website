import { cn } from '@/utils/cn'

/**
 * Success / error message box shown under a form.
 * Pass the `status` object from the useForm hook.
 */
export default function FormStatus({ status, className }) {
  if (status.state !== 'success' && status.state !== 'error') return null

  const isSuccess = status.state === 'success'
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'p-4 text-body-sm border',
        isSuccess
          ? 'bg-tertiary-container text-on-tertiary-container border-tertiary/40'
          : 'bg-error-container text-on-error-container border-error/40',
        className,
      )}
    >
      {status.message}
    </div>
  )
}
