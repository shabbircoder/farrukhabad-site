import { Section } from '../components/ui.jsx'
import { roadmap } from '../data/content.js'

export default function Roadmap() {
  return (
    <Section id="roadmap" className="bg-navy text-white">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Development Roadmap <span className="block font-medium text-gold sm:inline">/ विकास रोडमैप</span></h2>
      <p className="mt-2 text-blue-200">Proposed priorities, not guaranteed achievements.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {roadmap.map((r) => (
          <div key={r.en} className={`rounded-b-2xl border-t-4 bg-white/10 p-7 ${r.border}`}>
            <h3 className="text-2xl font-bold">{r.en}</h3>
            <p className="text-gold">{r.hi}</p>
            <ul className="mt-4 list-disc pl-5 leading-9">{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
