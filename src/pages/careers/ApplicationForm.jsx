import { submitJobApplication } from '@/api/careersApi'
import Button from '@/components/ui/Button'
import { FileField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField'
import FormStatus from '@/components/ui/FormStatus'
import Reveal from '@/components/ui/Reveal'
import { useForm } from '@/hooks/useForm'
import { isEmail, isEmpty, isPhone, isValidFile, minLength } from '@/utils/validators'

const RESUME_TYPES = ['pdf', 'doc', 'docx']
const MAX_RESUME_MB = 5

// A link must start with http:// or https://
const isUrl = (value) => /^https?:\/\/\S+\.\S+/i.test(String(value).trim())

/** Returns an error message for every field that is not filled in correctly. */
function validate(values) {
  const errors = {}

  if (isEmpty(values.fullName)) errors.fullName = 'Please enter your full name.'

  if (isEmpty(values.email)) errors.email = 'Please enter your email.'
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid email address.'

  if (isEmpty(values.phone)) errors.phone = 'Please enter your phone number.'
  else if (!isPhone(values.phone)) errors.phone = 'Please enter a valid phone number.'

  if (!isEmpty(values.linkedinUrl) && !isUrl(values.linkedinUrl)) {
    errors.linkedinUrl = 'Please paste the full link, starting with https://'
  }
  if (!isEmpty(values.portfolioUrl) && !isUrl(values.portfolioUrl)) {
    errors.portfolioUrl = 'Please paste the full link, starting with https://'
  }

  // The résumé is optional, but if one is attached it must be a PDF/DOC/DOCX up to 5 MB.
  if (values.resume && !isValidFile(values.resume, { types: RESUME_TYPES, maxSizeMB: MAX_RESUME_MB })) {
    errors.resume = `Please upload a PDF, DOC or DOCX file up to ${MAX_RESUME_MB} MB.`
  }

  if (isEmpty(values.introduction)) errors.introduction = 'Please write a short introduction.'
  else if (!minLength(values.introduction, 20)) errors.introduction = 'Please write at least 20 characters.'

  return errors
}

/**
 * Job / general application form. Sends everything (including the résumé file)
 * to POST /careers/applications — see src/api/careersApi.js.
 */
export default function ApplicationForm({ positions, selectedJob }) {
  const form = useForm({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      position: selectedJob?.title ?? positions[0],
      experience: '',
      skills: '',
      linkedinUrl: '',
      portfolioUrl: '',
      resume: null,
      introduction: '',
      jobId: selectedJob?.id ?? '', // only sent when applying for a specific job
    },
    validate,
    onSubmit: async (values) => {
      const result = await submitJobApplication(values)
      return result.message
    },
  })

  const { values, errors, handleChange } = form

  // Slides in from the right when scrolled to (see Reveal).
  return (
    <Reveal
      from="right"
      id="application-form"
      className="lg:col-span-7 p-7 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/70 scroll-mt-24"
    >
      <div className="mb-6 flex flex-col gap-2">
        <span className="font-label text-label-md text-primary">
          {selectedJob ? 'JOB APPLICATION' : 'GENERAL APPLICATION'}
        </span>
        <h2 className="font-headline text-headline-md text-on-surface">
          {selectedJob ? `Apply for ${selectedJob.title}` : 'Introduce Yourself to Our Team'}
        </h2>
      </div>

      <form onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            size="sm"
            label="Full Name *"
            name="fullName"
            value={values.fullName}
            onChange={handleChange}
            error={errors.fullName}
            placeholder="Your full name"
            autoComplete="name"
            required
          />
          <TextField
            size="sm"
            label="Email *"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            size="sm"
            label="Phone Number *"
            type="tel"
            name="phone"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="+91 98XXXXXXXX"
            autoComplete="tel"
            required
          />
          <SelectField
            size="sm"
            label="Position Interested In"
            name="position"
            value={values.position}
            onChange={handleChange}
            options={positions}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            size="sm"
            label="Experience"
            name="experience"
            value={values.experience}
            onChange={handleChange}
            placeholder="e.g., 3 years / Fresher"
          />
          <TextField
            size="sm"
            label="Key Skills"
            name="skills"
            value={values.skills}
            onChange={handleChange}
            placeholder="e.g., TypeScript, Python, React, AWS"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            size="sm"
            label="LinkedIn Profile"
            type="url"
            name="linkedinUrl"
            value={values.linkedinUrl}
            onChange={handleChange}
            error={errors.linkedinUrl}
            placeholder="https://linkedin.com/in/..."
          />
          <TextField
            size="sm"
            label="Portfolio / GitHub URL"
            type="url"
            name="portfolioUrl"
            value={values.portfolioUrl}
            onChange={handleChange}
            error={errors.portfolioUrl}
            placeholder="https://github.com/..."
          />
        </div>

        <FileField
          label="Resume Upload (PDF / DOCX)"
          name="resume"
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
          error={errors.resume}
        />

        <TextAreaField
          size="sm"
          label="Short Introduction *"
          name="introduction"
          rows={3}
          value={values.introduction}
          onChange={handleChange}
          error={errors.introduction}
          placeholder="Tell us about systems you've built and what kind of engineering work excites you."
          required
        />

        <FormStatus status={form.status} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button type="submit" icon="send" disabled={form.isSubmitting}>
            {form.isSubmitting ? 'Submitting…' : 'Submit Application'}
          </Button>
          <span className="text-body-sm text-outline">Direct WhatsApp review also available</span>
        </div>
      </form>
    </Reveal>
  )
}
