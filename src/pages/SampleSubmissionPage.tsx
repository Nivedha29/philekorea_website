import SampleSubmissionForm from '../components/forms/SampleSubmissionForm'
import PageHeader from '../components/ui/PageHeader'

export default function SampleSubmissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Samples"
        title="Sample Submission"
        intro="Placeholder: how to request a sample submission. Submission guidelines are to be added."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SampleSubmissionForm />
        </div>
      </section>
    </>
  )
}
