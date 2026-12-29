import ContactForm from '../components/forms/ContactForm'
import PageHeader from '../components/ui/PageHeader'

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Us"
        intro="Placeholder: a short invitation to get in touch. Contact details are to be added."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
