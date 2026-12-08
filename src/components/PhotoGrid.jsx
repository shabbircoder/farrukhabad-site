import { useEffect, useRef, useState } from 'react'

// Every photo sits in the same 16:9 box. object-contain keeps the whole picture visible.
export default function PhotoGrid({ posts }) {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const current = index === null ? null : posts[index]

  useEffect(() => {
    if (current && !dialog.current.open) dialog.current.showModal()
  }, [current])

  const step = (d) => setIndex((index + d + posts.length) % posts.length)

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setIndex(i)} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left">
            <span className="block aspect-video w-full bg-slate-100">
              <img src={p.image} alt={p.title} loading="lazy" className="size-full object-contain" />
            </span>
            <span className="block w-full truncate px-3 py-3 text-sm font-bold">{p.titleHi || p.title}</span>
          </button>
        ))}
      </div>
      {current && (
        <dialog ref={dialog} onClose={() => setIndex(null)} className="m-auto w-[min(94vw,900px)] rounded-2xl bg-navy-dark p-4 text-center text-white backdrop:bg-black/80">
          <img src={current.image} alt={current.title} className="mx-auto max-h-[70vh] max-w-full rounded-xl object-contain" />
          <p className="my-3">{current.titleHi || current.title}</p>
          <div className="flex justify-center gap-3 text-navy">
            <button type="button" onClick={() => step(-1)} className="min-h-11 rounded-lg bg-white px-4">‹ पिछला</button>
            <button type="button" onClick={() => dialog.current.close()} className="min-h-11 rounded-lg bg-saffron px-4 font-bold">बंद</button>
            <button type="button" onClick={() => step(1)} className="min-h-11 rounded-lg bg-white px-4">अगला ›</button>
          </div>
        </dialog>
      )}
    </>
  )
}