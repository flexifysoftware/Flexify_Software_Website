import { cn } from '@/utils/cn'
import Icon from './Icon'

/*
 * Form inputs that match the design. Each one shows a label, the field,
 * and an error message under it when `error` is set.
 *
 *   <TextField label="Full Name *" name="fullName" value={values.fullName} onChange={handleChange} error={errors.fullName} />
 *   <TextField label="Work Email *" icon="mail" type="email" ... />   ← icon inside the field, on the left
 *   <TextAreaField label="Message *" name="message" rows={4} ... />
 *   <SelectField label="Service" name="service" options={['AI Engineering', ...]} ... />
 *   <FileField label="Résumé" name="resume" accept=".pdf,.doc,.docx" ... />
 */

const fieldBase =
  'w-full px-4 bg-surface-container-lowest border text-on-surface placeholder-outline text-body-md focus:ring-1 focus:outline-none transition-colors'

const fieldPadding = { md: 'py-3', sm: 'py-2.5' }

function fieldClasses(error, size) {
  return cn(
    fieldBase,
    fieldPadding[size],
    error
      ? 'border-error focus:border-error focus:ring-error'
      : 'border-outline-variant focus:border-primary focus:ring-primary',
  )
}

function FieldWrapper({ label, error, hint, size, className, children }) {
  return (
    <label className={cn('flex flex-col', size === 'sm' ? 'gap-1.5' : 'gap-2', className)}>
      <span className="font-label text-label-md text-on-surface-variant">{label}</span>
      {children}
      {hint && !error && <span className="text-body-sm text-outline">{hint}</span>}
      {error && (
        <span className="text-body-sm text-error" role="alert">
          {error}
        </span>
      )}
    </label>
  )
}

export function TextField({ label, error, hint, size = 'md', icon, className, type = 'text', ...inputProps }) {
  const input = (
    <input
      type={type}
      aria-invalid={Boolean(error)}
      className={cn(fieldClasses(error, size), icon && 'pl-11')}
      {...inputProps}
    />
  )

  return (
    <FieldWrapper label={label} error={error} hint={hint} size={size} className={className}>
      {icon ? (
        <div className="relative flex items-center">
          <Icon name={icon} className="absolute left-3.5 text-outline text-title-md pointer-events-none" />
          {input}
        </div>
      ) : (
        input
      )}
    </FieldWrapper>
  )
}

export function TextAreaField({ label, error, hint, size = 'md', className, rows = 4, ...textareaProps }) {
  return (
    <FieldWrapper label={label} error={error} hint={hint} size={size} className={className}>
      <textarea rows={rows} aria-invalid={Boolean(error)} className={fieldClasses(error, size)} {...textareaProps} />
    </FieldWrapper>
  )
}

/** `options` can be strings or { value, label } objects. */
export function SelectField({ label, error, hint, size = 'md', className, options = [], placeholder, ...selectProps }) {
  return (
    <FieldWrapper label={label} error={error} hint={hint} size={size} className={className}>
      <select aria-invalid={Boolean(error)} className={fieldClasses(error, size)} {...selectProps}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const text = typeof option === 'string' ? option : option.label
          return (
            <option key={value} value={value}>
              {text}
            </option>
          )
        })}
      </select>
    </FieldWrapper>
  )
}

export function FileField({ label, error, hint, className, ...inputProps }) {
  return (
    <FieldWrapper label={label} error={error} hint={hint} size="sm" className={className}>
      <input
        type="file"
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full px-3 py-2 bg-surface-container-lowest border text-body-sm text-on-surface-variant',
          'file:mr-4 file:py-1.5 file:px-3 file:border-0 file:bg-surface-container-high file:text-on-surface file:text-label-md file:cursor-pointer',
          error ? 'border-error' : 'border-outline-variant',
        )}
        {...inputProps}
      />
    </FieldWrapper>
  )
}
