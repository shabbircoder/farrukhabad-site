import { useState } from 'react'
import { nav, site } from '../data/content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl border-b-4 border-saffron bg-navy text-sm font-extrabold text-white">{site.initials}</span>
          <span>
            <span className="block text-lg font-extrabold uppercase leading-tight">{site.name}</span>
            <span className="block text-xs text-muted">{site.place}</span>
          </span>
        </a>
        <button type="button" className="min-h-11 rounded-lg border border-line px-4 font-semibold xl:hidden" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? '✕ बंद' : '☰ मेनू'}
        </button>
        <nav id="main-nav" aria-label="Main" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-line bg-white px-5 py-2 xl:static xl:flex xl:flex-row xl:gap-5 xl:border-0 xl:p-0`}>
          {nav.map(([id, en, hi]) => (
            <a key={id} href={id === 'social' ? '#/gallery' : id === 'updates' ? '#/news' : `#${id}`} onClick={() => setOpen(false)} className="py-3 text-sm font-semibold hover:text-saffron xl:py-0 xl:text-center">
              {en} <span className="text-muted xl:block xl:text-xs">{hi}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
