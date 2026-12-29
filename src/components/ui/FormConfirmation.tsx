type FormConfirmationProps = {
  onReset: () => void
}

// Shown after a valid submission. The forms are not connected to a destination yet,
// so this message must not say anything was sent.
export default function FormConfirmation({ onReset }: FormConfirmationProps) {
  return (
    <div role="status" className="rounded-xl border border-sky bg-sky-light p-8 text-center">
      <h2 className="font-heading text-2xl font-semibold text-navy">Thank you</h2>
      <p className="mt-3 text-ink">
        Placeholder: this form is not connected yet, so your details have not been
        sent anywhere.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
      >
        Start again
      </button>
    </div>
  )
}
