import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { sequencing, services } from '../../data/home'
import { isBlank, isEmail } from '../../lib/validation'
import { inputClass } from '../ui/formStyles'
import FormConfirmation from '../ui/FormConfirmation'
import FormField from '../ui/FormField'

type SampleValues = {
  name: string
  email: string
  organisation: string
  sampleType: string
  sampleCount: string
  service: string
  notes: string
}
type SampleErrors = Partial<Record<keyof SampleValues, string>>

const emptyValues: SampleValues = {
  name: '',
  email: '',
  organisation: '',
  sampleType: '',
  sampleCount: '',
  service: '',
  notes: '',
}

// Service choices come from the same data as the homepage, so they stay in step.
const serviceOptions = [...services.map((s) => s.title), sequencing.title, 'Other']

function validate(v: SampleValues): SampleErrors {
  const errors: SampleErrors = {}
  if (isBlank(v.name)) errors.name = 'Please enter your name.'
  if (isBlank(v.email)) errors.email = 'Please enter your email address.'
  else if (!isEmail(v.email)) errors.email = 'This email address does not look right.'
  if (isBlank(v.organisation)) errors.organisation = 'Please enter your organisation.'
  if (isBlank(v.sampleType)) errors.sampleType = 'Please describe the sample type.'
  const count = Number(v.sampleCount)
  if (isBlank(v.sampleCount) || !Number.isInteger(count) || count < 1)
    errors.sampleCount = 'Enter a whole number of samples, at least 1.'
  if (isBlank(v.service)) errors.service = 'Please choose a service.'
  return errors
}

// Sample submission form. Validates input and shows a confirmation, but sends nothing
// until the submission destination is decided.
export default function SampleSubmissionForm() {
  const [params] = useSearchParams()
  const [values, setValues] = useState<SampleValues>(() => {
    const service = params.get('service') ?? ''
    return service === 'nCounter Analysis' ? {
      ...emptyValues, service,
      sampleType: params.get('sampleType') ?? '',
      sampleCount: params.get('sampleCount') ?? '',
      notes: params.get('notes') ?? '',
    } : emptyValues
  })
  const [errors, setErrors] = useState<SampleErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const update =
    (field: keyof SampleValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((current) => ({ ...current, [field]: e.target.value }))

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) setSubmitted(true)
  }

  const reset = () => {
    setValues(emptyValues)
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) return <FormConfirmation onReset={reset} />

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <FormField id="sample-name" label="Name" required error={errors.name}>
          <input
            id="sample-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'sample-name-error' : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField id="sample-email" label="Email" required error={errors.email}>
          <input
            id="sample-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'sample-email-error' : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField id="sample-organisation" label="Organisation" required error={errors.organisation}>
          <input
            id="sample-organisation"
            type="text"
            autoComplete="organization"
            value={values.organisation}
            onChange={update('organisation')}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? 'sample-organisation-error' : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField id="sample-service" label="Service requested" required error={errors.service}>
          <select
            id="sample-service"
            value={values.service}
            onChange={update('service')}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'sample-service-error' : undefined}
            className={inputClass}
          >
            <option value="">Choose a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="sample-type" label="Sample type" required error={errors.sampleType}>
          <input
            id="sample-type"
            type="text"
            value={values.sampleType}
            onChange={update('sampleType')}
            aria-invalid={Boolean(errors.sampleType)}
            aria-describedby={errors.sampleType ? 'sample-type-error' : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField id="sample-count" label="Number of samples" required error={errors.sampleCount}>
          <input
            id="sample-count"
            type="number"
            min={1}
            step={1}
            value={values.sampleCount}
            onChange={update('sampleCount')}
            aria-invalid={Boolean(errors.sampleCount)}
            aria-describedby={errors.sampleCount ? 'sample-count-error' : undefined}
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField id="sample-notes" label="Notes (optional)">
        <textarea
          id="sample-notes"
          rows={4}
          value={values.notes}
          onChange={update('notes')}
          className={inputClass}
        />
      </FormField>

      <button
        type="submit"
        className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
      >
        Submit sample request
      </button>
    </form>
  )
}
