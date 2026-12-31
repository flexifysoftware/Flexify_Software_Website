import { useSearchParams } from 'react-router-dom'
import { submitContactForm } from '@/api/contactApi'
import Button from '@/components/ui/Button'
import { SelectField, TextAreaField, TextField } from '@/components/ui/FormField'
import FormStatus from '@/components/ui/FormStatus'
import Reveal from '@/components/ui/Reveal'
import { services } from '@/data/services'
import { useForm } from '@/hooks/useForm'
import { isEmail, isEmpty, isPhone, minLength } from '@/utils/validators'

// "Service Area" choices: the five services + a general option.
const SERVICE_OPTIONS = [
  ...services.map((service) => ({ value: service.title, label: service.title })),
  { value: 'General Inquiry', label: 'General Inquiry / Careers' },
]

/** Returns an error message for every field that is not filled in correctly. */
function validate(values) {
  const errors = {}

  if (isEmpty(values.fullName)) errors.fullName = 'Please enter your name.'

  if (isEmpty(values.email)) errors.email = 'Please enter your work email.'
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid email address.'

  // Phone is optional, but it must look like a phone number if filled in.
  if (!isEmpty(values.phone) && !isPhone(values.phone)) errors.phone = 'Please enter a valid phone number.'

  if (isEmpty(values.message)) errors.message = 'Please share a few project details.'
  else if (!minLength(values.message, 10)) errors.message = 'Please add a little more detail (at least 10 characters).'

  return errors
}

/** Project inquiry form. Sends to POST /contact — see src/api/contactApi.js. */
export default function ContactForm() {
  // A link such as /contact?service=AI%20Engineering opens the form with that service selected.
  const [searchParams] = useSearchParams()
  const requestedService = searchParams.get('service')
  const initialService = SERVICE_OPTIONS.some((option) => option.value === requestedService)
    ? requestedService
    : SERVICE_OPTIONS[0].value

  const form = useForm({
    initialValues: { fullName: '', company: '', email: '', phone: '', service: initialService, message: '' },
    validate,
    onSubmit: async (values) => {
      const result = await submitContactForm(values)
      return result.message
    },
  })

  const { values, errors, handleChange } = form

  // Slides in from the left when scrolled to (see Reveal).
  return (
    <Reveal
      from="left"
      className="lg:col-span-7 p-7 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/50"
    >
      <form onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <TextField
            label="Full Name *"
            name="fullName"
            value={values.fullName}
            onChange={handleChange}
            error={errors.fullName}
            placeholder="e.g., Priya Sharma"
            autoComplete="name"
            required
          />
          <TextField
            label="Company / Organization"
            name="company"
            value={values.company}
            onChange={handleChange}
            placeholder="Your company name"
            autoComplete="organization"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <TextField
            icon="mail"
            label="Work Email *"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
          <TextField
            icon="call"
            label="Phone / WhatsApp"
            type="tel"
            name="phone"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="+91 98XXXXXXXX"
            autoComplete="tel"
          />
        </div>

        <SelectField
          label="Service Area"
          name="service"
          value={values.service}
          onChange={handleChange}
          options={SERVICE_OPTIONS}
        />

        <TextAreaField
          label="Project Details *"
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          error={errors.message}
          placeholder="Briefly describe what you are building, your timeline, or how we can help."
          required
        />

        <FormStatus status={form.status} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button type="submit" icon="send" disabled={form.isSubmitting}>
            {form.isSubmitting ? 'Sending…' : 'Send Project Inquiry'}
          </Button>
          <span className="text-body-sm text-outline">Typical response within one business day</span>
        </div>
      </form>
    </Reveal>
  )
}
