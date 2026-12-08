import PostMedia from './PostMedia.jsx'
import { formatDate } from './ui.jsx'

export default function NewsGrid({ posts }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((p) => (
        <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
          <PostMedia post={p} className="aspect-video" />
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-bold uppercase text-leaf">{p.category}</p>
            <h3 className="mt-1 line-clamp-2 font-bold leading-snug">{p.titleHi || p.title}</h3>
            <p className="mt-1 text-xs text-muted">{formatDate(p.createdAt)}</p>
            <a href={`#/post/${p.id}`} className="mt-auto inline-block pt-3 font-bold text-brand">पूरा पढ़ें →</a>
          </div>
        </article>
      ))}
    </div>
  )
}