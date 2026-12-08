import { formatDate } from '../components/ui.jsx'
import { deletePost } from '../firebase/posts.js'

export default function PostList({ posts, onEdit }) {
  async function remove(post) {
    if (!window.confirm(`Delete "${post.title}"?`)) return
    try {
      await deletePost(post.id)
    } catch (err) {
      window.alert(err.message)
    }
  }

  return (
    <section className="rounded-2xl bg-white p-5">
      <h2 className="text-lg font-bold">Published posts ({posts.length})</h2>
      {posts.length === 0 && <p className="mt-2 text-muted">Nothing published yet.</p>}
      <ul className="mt-3 divide-y divide-line">
        {posts.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="break-words font-semibold">{p.title}</p>
              <p className="text-xs text-muted">{p.type} · {p.category} · {formatDate(p.createdAt)}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => onEdit(p)} className="min-h-11 rounded-lg border border-brand px-4 text-brand">Edit</button>
              <button type="button" onClick={() => remove(p)} className="min-h-11 rounded-lg border border-red-700 px-4 text-red-700">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
