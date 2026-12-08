import { nav, site } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-navy-dark px-5 pb-7 pt-12 text-blue-100 sm:px-8 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold uppercase text-white">{site.name}</p>
          <p>{site.place}</p>
          <p>शिक्षा | स्वास्थ्य | समाज सेवा</p>
        </div>
        <div>
          <p className="font-bold text-white">Quick links</p>
          <div className="flex flex-wrap gap-x-4">{nav.map(([id, en]) => <a key={id} href={id === 'social' ? '#/gallery' : id === 'updates' ? '#/news' : `#${id}`} className="py-1 hover:underline">{en}</a>)}</div>
        </div>
        <div>
          <p className="font-bold text-white">Contact</p>
          <p className="break-words">{site.email}<br />{site.phone}</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl border-t border-blue-900 pt-5 text-sm">
        <a href="#/privacy" className="underline">Privacy Policy</a> · <a href="#/terms" className="underline">Terms</a> · © {new Date().getFullYear()} {site.name} · Published by {site.publisher}
      </p>
    </footer>
  )
}
