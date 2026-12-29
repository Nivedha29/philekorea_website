import SectionHeading from '../ui/SectionHeading'

// Introduction to Phile Korea on the homepage.
export default function IntroSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Phile Korea"
          title="필코리아는 고객 여러분에게 더욱 프로다운 모습으로 다가서겠습니다."
          description="1st PhileKorea was established Feb 2000"
        />
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-lg text-ink">
          <p>It represents around 20 foreign suppliers including New England BioLabs(NEB) products.</p>
          <p>Makes revenue more than 13 millions US$ per year</p>
          <p>Employees around 34 people.</p>
          <p>Has 2 offices Seoul and Daejeon in Korea.</p>
          <p>lab service business has operated well equipped around.</p>
          <p>One of our business definitions is focusing on communications with Korean bio scientists and clinicians having a professional knowledge.</p>
          <p>1st PhileKorea is an open-minded company and looking forward to cooperating with your company for contribution bioscience!</p>
        </div>
      </div>
    </section>
  )
}
