// import { useState } from 'react'
// import PostMedia from '../components/PostMedia.jsx'
// import { formatDate, Heading, Notice, Section } from '../components/ui.jsx'
// import usePosts from '../hooks/usePosts.js'

// export default function Updates() {
//   const [count, setCount] = useState(8)
//   const { posts, loading, error } = usePosts(['news', 'video'], count)

//   return (
//     <Section id="updates">
//       <Heading en="News & Videos" hi="समाचार और वीडियो" />
//       <div className="mt-6">
//         {loading && <Notice>लोड हो रहा है…</Notice>}
//         {error && <Notice tone="error">Updates could not be loaded.</Notice>}
//         {!loading && !error && posts.length === 0 && <Notice>अभी कोई समाचार नहीं है। No updates yet.</Notice>}
//       </div>
//       <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         {posts.map((p) => (
//           <article key={p.id} className="overflow-hidden rounded-2xl border border-line">
//             <PostMedia post={p} className="h-40" />
//             <div className="p-5">
//               <p className="text-xs font-bold uppercase text-leaf">{p.category}</p>
//               <h3 className="mt-1 font-bold leading-snug">{p.titleHi || p.title}</h3>
//               <p className="mt-1 text-xs text-muted">{formatDate(p.createdAt)}</p>
//               <a href={`#/post/${p.id}`} className="mt-3 inline-block font-bold text-brand">पूरा पढ़ें →</a>
//             </div>
//           </article>
//         ))}
//       </div>
//       {posts.length === count && (
//         <button type="button" onClick={() => setCount(count + 8)} className="mx-auto mt-8 block min-h-11 rounded-xl border border-brand px-6 font-bold text-brand">और देखें / Load more</button>
//       )}
//     </Section>
//   )
// }








import NewsGrid from '../components/NewsGrid.jsx'
import { Heading, Notice, Section } from '../components/ui.jsx'
import usePosts from '../hooks/usePosts.js'

const HOME_LIMIT = 4

export default function Updates() {
  const { posts, loading, error } = usePosts(['news', 'video'], HOME_LIMIT + 1)

  return (
    <Section id="updates">
      <Heading en="News & Videos" hi="समाचार और वीडियो" />
      <div className="mt-6">
        {loading && <Notice>लोड हो रहा है…</Notice>}
        {error && <Notice tone="error">Updates could not be loaded.</Notice>}
        {!loading && !error && posts.length === 0 && <Notice>अभी कोई समाचार नहीं है। No updates yet.</Notice>}
      </div>
      <NewsGrid posts={posts.slice(0, HOME_LIMIT)} />
      {posts.length > HOME_LIMIT && (
        <div className="mt-8 text-center">
          <a href="#/news" className="inline-block rounded-xl bg-navy px-7 py-3.5 font-bold text-white">और समाचार देखें / View More →</a>
        </div>
      )}
    </Section>
  )
}