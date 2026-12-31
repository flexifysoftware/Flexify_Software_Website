import { useState } from 'react'

/**
 * Handles form values, validation and submit status in one place.
 *
 *   const form = useForm({
 *     initialValues: { name: '', email: '' },
 *     validate: (values) => ({ email: !values.email ? 'Email is required' : undefined }),
 *     onSubmit: async (values) => {
 *       const result = await submitContactForm(values)
 *       return result.message // shown as the success message
 *     },
 *   })
 *
 *   <form onSubmit={form.handleSubmit} noValidate>
 *     <input name="email" value={form.values.email} onChange={form.handleChange} />
 *     {form.errors.email}
 *   </form>
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' }) // idle | submitting | success | error

  function handleChange(event) {
    const { name, value, type, checked, files } = event.target
    let nextValue = value
    if (type === 'checkbox') nextValue = checked
    if (type === 'file') nextValue = files?.[0] ?? null

    setValues((previous) => ({ ...previous, [name]: nextValue }))
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const formElement = event.currentTarget

    const validationErrors = removeEmpty(validate ? validate(values) : {})
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ state: 'error', message: 'Please fix the highlighted fields.' })
      return
    }

    setStatus({ state: 'submitting', message: '' })
    try {
      const successMessage = await onSubmit(values)
      setStatus({ state: 'success', message: successMessage || 'Submitted successfully.' })
      setValues(initialValues)
      formElement.reset() // also clears file inputs
    } catch (error) {
      setStatus({ state: 'error', message: error.message || 'Something went wrong. Please try again.' })
      if (error.fieldErrors) setErrors(error.fieldErrors) // field errors sent back by the backend
    }
  }

  return {
    values,
    errors,
    status,
    isSubmitting: status.state === 'submitting',
    handleChange,
    handleSubmit,
  }
}

function removeEmpty(object) {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => Boolean(value)))
}
