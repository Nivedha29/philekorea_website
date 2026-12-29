import type { ReactNode } from 'react'

type FormFieldProps = {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

// Wraps one input with its label and error message. The input must use
// id={id}, and aria-describedby={`${id}-error`} when there is an error,
// so screen readers announce the message with the field.
export default function FormField({ id, label, error, required, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy">
        {label}
        {required && (
          <span aria-hidden="true" className="text-navy-soft">
            {' '}*
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
