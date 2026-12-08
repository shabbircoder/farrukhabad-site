import { site } from '../data/content.js'

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-linear-125 from-navy to-brand text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 pt-12 sm:px-8 lg:flex-row lg:items-end lg:pt-20">
        <div className="flex-1 lg:pb-20">
          <span className="inline-block rounded-full border border-saffron px-4 py-1.5 text-sm font-semibold text-amber-200">Farrukhabad · फर्रुखाबाद</span>
          <h1 className="mt-5 text-6xl font-extrabold leading-none tracking-tight sm:text-8xl">{site.name}</h1>
          <p className="mt-3 text-lg font-semibold text-gold sm:text-2xl">Education | Healthcare | Social Service</p>
          <p className="text-lg font-semibold sm:text-2xl">शिक्षा | स्वास्थ्य | समाज सेवा</p>
          <p className="mt-4 max-w-xl text-blue-100">An educated professional and social worker committed to understanding public concerns and contributing to the development of Farrukhabad.</p>
          <p className="mt-3 max-w-xl leading-relaxed text-blue-200">एक शिक्षित पेशेवर एवं समाजसेवी, जो फर्रुखाबाद की जनसमस्याओं को समझने और क्षेत्र के विकास में योगदान देने के लिए प्रतिबद्ध हैं।</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#poll" className="rounded-xl bg-saffron px-7 py-3.5 font-bold text-navy">अपनी राय दें / Vote</a>
            <a href="#vision" className="rounded-xl border border-white px-7 py-3.5 font-bold">Development Vision</a>
          </div>
        </div>
        <div className="relative h-80 w-full max-w-md overflow-hidden rounded-t-full border-6 border-b-0 border-white/35 bg-linear-to-b from-mist to-blue-200 sm:h-[30rem]">
          {site.portrait ? (
            <img src={site.portrait} alt={site.name} className="size-full object-cover object-top" />
          ) : (
            <div className="flex size-full items-end justify-center pb-8 font-bold text-navy">[Portrait of {site.name}]</div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="h-2 bg-[linear-gradient(90deg,#f39a16_33%,#fff_33%_66%,#18864b_66%)]" />
    </section>
  )
}
