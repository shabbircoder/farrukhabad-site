// import { useEffect, useRef, useState } from 'react'
// import { Heading, Notice, Section } from '../components/ui.jsx'
// import usePosts from '../hooks/usePosts.js'

// export default function SocialWork() {
//   const { posts, loading, error } = usePosts(['photo'], 12)
//   const [index, setIndex] = useState(null)
//   const dialog = useRef(null)
//   const current = index === null ? null : posts[index]

//   useEffect(() => {
//     if (current && !dialog.current.open) dialog.current.showModal()
//   }, [current])

//   const step = (d) => setIndex((index + d + posts.length) % posts.length)

//   return (
//     <Section id="social" className="bg-mist">
//       <Heading en="Social Work & Gallery" hi="सामाजिक कार्य" />
//       <div className="mt-6">
//         {loading && <Notice>लोड हो रहा है…</Notice>}
//         {error && <Notice tone="error">Photos could not be loaded.</Notice>}
//         {!loading && !error && posts.length === 0 && <Notice>अभी कोई फ़ोटो नहीं है। No photos yet.</Notice>}
//       </div>
//       <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
//         {posts.map((p, i) => (
//           <button key={p.id} type="button" onClick={() => setIndex(i)} className="relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl">
//             <img src={p.image} alt={p.title} loading="lazy" className="w-full" />
//             <span className="absolute inset-x-3 bottom-3 rounded-xl bg-white px-3 py-2 text-left text-sm font-bold">{p.title}</span>
//           </button>
//         ))}
//       </div>
//       {current && (
//         <dialog ref={dialog} onClose={() => setIndex(null)} className="m-auto w-[min(94vw,900px)] rounded-2xl bg-navy-dark p-4 text-center text-white backdrop:bg-black/80">
//           <img src={current.image} alt={current.title} className="mx-auto max-h-[70vh] rounded-xl" />
//           <p className="my-3">{current.title}</p>
//           <div className="flex justify-center gap-3 text-navy">
//             <button type="button" onClick={() => step(-1)} className="min-h-11 rounded-lg bg-white px-4">‹ पिछला</button>
//             <button type="button" onClick={() => dialog.current.close()} className="min-h-11 rounded-lg bg-saffron px-4 font-bold">बंद</button>
//             <button type="button" onClick={() => step(1)} className="min-h-11 rounded-lg bg-white px-4">अगला ›</button>
//           </div>
//         </dialog>
//       )}
//     </Section>
//   )
// }




import PhotoGrid from '../components/PhotoGrid.jsx'
import { Heading, Notice, Section } from '../components/ui.jsx'
import usePosts from '../hooks/usePosts.js'

const HOME_LIMIT = 4

export default function SocialWork() {
  // One extra is fetched only to know whether the "more" button is needed.
  const { posts, loading, error } = usePosts(['photo'], HOME_LIMIT + 1)

  return (
    <Section id="social" className="bg-mist">
      <Heading en="Social Work & Gallery" hi="सामाजिक कार्य" />
      <div className="mt-6">
        {loading && <Notice>लोड हो रहा है…</Notice>}
        {error && <Notice tone="error">Photos could not be loaded.</Notice>}
        {!loading && !error && posts.length === 0 && <Notice>अभी कोई फ़ोटो नहीं है। No photos yet.</Notice>}
      </div>
      <PhotoGrid posts={posts.slice(0, HOME_LIMIT)} />
      {posts.length > HOME_LIMIT && (
        <div className="mt-8 text-center">
          <a href="#/gallery" className="inline-block rounded-xl bg-navy px-7 py-3.5 font-bold text-white">और फ़ोटो देखें / View More →</a>
        </div>
      )}
    </Section>
  )
}