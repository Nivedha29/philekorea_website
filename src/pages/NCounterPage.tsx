import { Link } from 'react-router-dom'
import { useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import ncounterImage from '../assets/nCounter.png'

const panels = ['Immunology', 'Infectious Disease', 'Neuroscience', 'Oncology', 'miRNA Expression', 'Custom CodeSet', 'Not sure — consultation required']
const steps = [
  ['Sample receipt', 'Confirm the project and receive the samples.'],
  ['RNA preparation & QC', 'Extract RNA from tissue when required; assess RNA quality and issue a QC report.'],
  ['nCounter experiment', 'Hybridize probes and perform digital counting on the instrument.'],
  ['Data analysis', 'Review data quality, annotate samples and normalize counts.'],
  ['Report delivery', 'Provide count data, heatmaps and raw files as applicable; confirm remaining sample handling.'],
]
const primary = 'rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft'
const secondary = 'rounded-md border border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-sky-light'
const field = 'mt-2 w-full rounded-md border border-sky bg-white p-3 text-sm text-ink'

export default function NCounterPage() {
  const [panel, setPanel] = useState('')
  const [species, setSpecies] = useState('')
  const [sample, setSample] = useState('')
  const [count, setCount] = useState('')
  const [analysis, setAnalysis] = useState('Basic data analysis')
  const query = new URLSearchParams({ service: 'nCounter Analysis', sampleType: sample, sampleCount: count, notes: [panel && `Panel: ${panel}`, species && `Species: ${species}`, `Analysis: ${analysis}`].filter(Boolean).join('\n') })
  return (
    <>
      <section className="relative isolate bg-navy text-white">
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
    style={{ backgroundImage: `url(${ncounterImage})` }}
  />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">Laboratory services / Bruker</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">nCounter® Analysis Service</h1>
          <p className="mt-4 text-xl text-sky-light">Direct digital gene expression profiling</p>
          <p className="mt-4 max-w-3xl text-lg text-sky-light" lang="ko">증폭 없이 다수의 유전자 발현을 정량하는 분석 서비스입니다. 연구 설계, 패널 선정, 실험 및 데이터 분석을 지원합니다.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href="#ncounter-request" className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy">Request service</a><Link to="/contact" className="rounded-md border border-sky px-6 py-3 text-sm font-semibold text-white">Request quotation / consultation</Link></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="Service overview / 서비스 소개" />
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          { [['Up to 800 targets','Multiplex measurement in a single assay, depending on panel.'], ['No amplification','Direct barcode-based detection without PCR or sequencing library preparation.'], ['Flexible samples','Isolated RNA, FFPE-derived material and selected lysates, subject to assay review.']].map(([title, description]) => <article key={title} className="rounded-xl border border-sky/40 bg-sky-light p-6"><h3 className="text-xl font-semibold text-navy">{title}</h3><p className="mt-3 text-sm">{description}</p></article>) }
        </div>
        <p className="mt-5 text-sm">Published service timing: within 7 days after RNA and CodeSet readiness; confirm the schedule for each project.</p>
      </section>
      <section className="bg-sky-light py-12"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="How nCounter works / 분석 원리" description="Target-specific reporter and capture probes bind the target; fluorescent barcodes are then detected and counted." />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">{['Probe hybridization','Barcode detection','Digital count matrix'].map((title,i)=><article key={title} className="rounded-xl bg-white p-6"><span className="text-sm font-semibold text-navy">0{i+1}</span><h3 className="mt-2 font-semibold text-navy">{title}</h3><div aria-hidden="true" className="mt-4 flex h-8 items-center gap-1">{(i===2? ['#8da9c4','#13315c','#8da9c4','#0b2545']:['#2980b9','#41a56c','#e2ae39','#c45f78','#2980b9','#41a56c']).map((color,j)=><span key={j} style={{backgroundColor:color,height:i===2?`${12+j*5}px`:'16px'}} className="w-5 rounded-sm" />)}</div></article>)}</div>
      </div></section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="Panels & assays / 분석 패널" description="Select a predesigned research panel or discuss a custom CodeSet. Availability depends on species and assay." />
        <div className="mt-6 flex flex-wrap gap-3">{panels.map(p=><button type="button" key={p} aria-pressed={panel===p} onClick={()=>setPanel(p)} className={panel===p?primary:secondary}>{p}</button>)}</div>
        <a className="mt-5 inline-block font-semibold text-navy underline" href="https://philekorea.kr/default/nanoString/Panels_Assay.php?sub=02" target="_blank" rel="noreferrer">Official panel information ↗</a>
      </section>
      <section className="bg-sky-light py-12"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="Service workflow / 실험 진행 과정" />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{steps.map(([title,description],i)=><li key={title} className="rounded-xl bg-white p-5"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white">{i+1}</span><h3 className="mt-4 font-semibold text-navy">{title}</h3><p className="mt-2 text-sm">{description}</p></li>)}</ol>
      </div></section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="Data analysis / 데이터 분석" />
        <div className="mt-6 grid gap-6 md:grid-cols-2"><article className="rounded-xl border border-sky/40 p-6"><h3 className="text-xl font-semibold text-navy">Basic data analysis</h3><p className="mt-3">Raw RCC files, normalized counts, QC and standard report outputs.</p></article><article className="rounded-xl border border-sky/40 p-6"><h3 className="text-xl font-semibold text-navy">Premium interactive analysis</h3><p className="mt-3">Discuss additional analysis and interactive reporting with our team. Additional fees may apply.</p></article></div>
      </section>
      <section id="ncounter-request" className="scroll-mt-24 bg-sky-light py-12"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading align="left" title="Plan your project / 서비스 신청" description="Select preliminary project details and continue to the existing sample submission form. Sample QC limits and shipping instructions are confirmed during consultation." />
        <form className="mt-6 rounded-xl bg-white p-6" onSubmit={e=>e.preventDefault()}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-semibold">Panel<select className={field} value={panel} onChange={e=>setPanel(e.target.value)}><option value="">Choose a panel</option>{panels.map(p=><option key={p}>{p}</option>)}</select></label>
            <label className="text-sm font-semibold">Species<select className={field} value={species} onChange={e=>setSpecies(e.target.value)}><option value="">Choose species</option>{['Human','Mouse','Other'].map(p=><option key={p}>{p}</option>)}</select></label>
            <label className="text-sm font-semibold">Sample type<select className={field} value={sample} onChange={e=>setSample(e.target.value)}><option value="">Choose sample type</option>{['Isolated RNA','FFPE tissue / RNA','Cell lysate','Blood lysate','Other'].map(p=><option key={p}>{p}</option>)}</select></label>
            <label className="text-sm font-semibold">Number of samples<input className={field} type="number" min="1" step="1" value={count} onChange={e=>setCount(e.target.value)} /></label>
            <label className="text-sm font-semibold">Analysis package<select className={field} value={analysis} onChange={e=>setAnalysis(e.target.value)}><option>Basic data analysis</option><option>Premium interactive analysis</option></select></label>
          </div>
          <div className="mt-6 flex flex-wrap gap-4"><Link className={primary} to={`/sample-submission?${query.toString()}`}>Continue to sample submission</Link><Link className={secondary} to="/contact">Technical consultation</Link></div>
          <p className="mt-4 text-sm">Prototype only — no order or sample information is transmitted.</p>
        </form>
      </div></section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><SectionHeading align="left" title="Frequently asked questions" />
        { [['Can I use FFPE samples?','Yes, subject to assay-specific RNA quality and suitability review.'],['Can I design a custom panel?','Custom CodeSets can be discussed with the technical team.'],['What should I prepare?','Sample IDs, groups, species, RNA quantity and available QC records.'],['How much does the service cost?','Request a quotation based on panel, sample count and analysis scope.']].map(([q,a])=><details key={q} className="mt-4 rounded-lg border border-sky/40 p-4"><summary className="cursor-pointer font-semibold text-navy">{q}</summary><p className="mt-3 text-sm">{a}</p></details>)}
      </section>
    </>
  )
}
