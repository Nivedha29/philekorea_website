import { useState, type ChangeEvent, type FormEvent } from 'react'
import { isBlank, isEmail } from '../../lib/validation'
import { inputClass } from '../ui/formStyles'
import FormConfirmation from '../ui/FormConfirmation'
import FormField from '../ui/FormField'

type ContactValues = {
  name: string
  email: string
  phone: string
  message: string
}
type ContactErrors = Partial<Record<keyof ContactValues, string>>

const emptyValues: ContactValues = { name: '', email: '', phone: '', message: '' }

function validate(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (isBlank(v.name)) errors.name = 'Please enter your name.'
  if (isBlank(v.email)) errors.email = 'Please enter your email address.'
  else if (!isEmail(v.email)) errors.email = 'This email address does not look right.'
  if (isBlank(v.message)) errors.message = 'Please enter a message.'
  return errors
}

// Contact form. Validates input and shows a confirmation, but sends nothing:
// the submission destination has not been decided yet.
export default function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const update =
    (field: keyof ContactValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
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
      <FormField id="contact-name" label="Name" required error={errors.name}>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField id="contact-email" label="Email" required error={errors.email}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField id="contact-phone" label="Phone (optional)">
        <input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update('phone')}
          className={inputClass}
        />
      </FormField>

      <FormField id="contact-message" label="Message" required error={errors.message}>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <button
        type="submit"
        className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
      >
        Send message
      </button>
    </form>
  )
}
