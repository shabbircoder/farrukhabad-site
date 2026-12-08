import { Section } from '../components/ui.jsx'
import { policies } from '../data/content.js'

export default function Vision() {
  return (
    <Section id="vision" className="bg-mist">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-5xl">Vision for a Better Farrukhabad</h2>
        <p className="mt-2 text-xl font-semibold text-brand sm:text-3xl">बेहतर फर्रुखाबाद के लिए विकास दृष्टि</p>
        <p className="mt-4 inline-block rounded-2xl bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-900">
          Proposed initiatives · प्रस्तावित पहल — not approved or implemented government projects
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {policies.map((p) => (
          <article key={p.id} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7 shadow-lg shadow-navy/5">
            <div className="flex items-center justify-between">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-135 from-navy to-brand">
                <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFC15E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon} /></svg>
              </div>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-leaf">Proposed</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{p.en}</h3>
              <p className="font-semibold text-brand">{p.hi}</p>
            </div>
            <p className="text-muted">{p.desc}</p>
            <ul className="list-disc pl-5 text-sm leading-6">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <a href={`#/policy/${p.id}`} className="mt-auto pt-2 font-bold text-brand">Explore More →</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
