import { Section } from '../components/ui.jsx'

export default function Terms() {
  return (
    <Section>
      <a href="#home" className="font-bold text-brand">← वापस / Back</a>
      <h1 className="mt-4 text-3xl font-extrabold">Terms &amp; Conditions / नियम व शर्तें</h1>
      <p className="text-sm text-muted">Draft for legal review.</p>
      <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5">
        <li>Proposals are not guarantees.</li>
        <li>The poll is not a scientific survey. It is limited to one response per browser, not per verified person.</li>
        <li>Content on this site belongs to its publisher.</li>
        <li>The poll may be closed or its results hidden at any time, including to follow election rules.</li>
      </ul>
    </Section>
  )
}
