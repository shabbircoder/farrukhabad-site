import { Notice, Section } from '../components/ui.jsx'
import { policies } from '../data/content.js'

export default function PolicyDetail({ id }) {
  const p = policies.find((x) => x.id === id)
  return (
    <Section>
      <a href="#vision" className="font-bold text-brand">← वापस / Back</a>
      {!p ? <div className="mt-5"><Notice tone="warn">Page not found.</Notice></div> : (
        <div className="mt-5 overflow-hidden rounded-3xl border border-line">
          <div className="bg-linear-125 from-navy to-brand p-8 text-white">
            <p className="text-sm font-bold text-gold">POLICY DETAIL · PROPOSED</p>
            <h1 className="mt-2 text-3xl font-extrabold">{p.en}</h1>
            <p className="text-xl">{p.hi}</p>
          </div>
          <div className="grid gap-6 p-8 md:grid-cols-3">
            <div><h2 className="text-xl font-bold">The concern</h2><p className="mt-2">[Verified description of the local issue, with source]</p></div>
            <div><h2 className="text-xl font-bold">Proposed actions</h2><ul className="mt-2 list-disc pl-5">{p.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            <div><h2 className="text-xl font-bold">Status and needs</h2><p className="mt-2">Status: Proposed, not approved<br />Funding: [To be assessed]<br />Authority: [Responsible department]</p></div>
          </div>
        </div>
      )}
    </Section>
  )
}
