import { Heading, Section } from '../components/ui.jsx'
import { about, site } from '../data/content.js'

export default function About() {
  return (
    <Section id="about">
      <Heading en={`About ${site.name}`} hi="परिचय" />
      <p className="mt-3 max-w-2xl text-muted">[Short verified biography: background, connection with Farrukhabad, and areas of work.]</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {about.map(([en, hi, text]) => (
          <div key={en} className="rounded-2xl bg-mist p-7">
            <div className="mb-4 h-1 w-10 bg-saffron" />
            <h3 className="text-xl font-bold">{en}</h3>
            <p className="font-semibold text-brand">{hi}</p>
            <p className="mt-3 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
