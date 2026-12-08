import { Heading, Section } from '../components/ui.jsx'
import { site } from '../data/content.js'

// No contact form on purpose: the site collects no personal information.
export default function Contact() {
  return (
    <Section id="contact" className="bg-mist">
      <Heading en="Contact" hi="संपर्क" />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[['Email / ईमेल', site.email], ['Phone / फ़ोन', site.phone], ['Office / कार्यालय', site.office]].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-6">
            <p className="text-sm font-semibold text-muted">{label}</p>
            <p className="mt-1 break-words text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {site.social.map((s) => (
          <a key={s.label} href={s.url || undefined} target="_blank" rel="noreferrer" className="rounded-xl border border-brand px-5 py-3 font-bold text-brand">{s.label}</a>
        ))}
        {site.mapUrl && <a href={site.mapUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-saffron px-5 py-3 font-bold">Google Maps</a>}
      </div>
    </Section>
  )
}
