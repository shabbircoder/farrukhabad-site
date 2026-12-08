import { useEffect, useState } from 'react'
import PostMedia from '../components/PostMedia.jsx'
import { formatDate, Notice, Section } from '../components/ui.jsx'
import { isConfigured } from '../firebase/config.js'
import { getPost } from '../firebase/posts.js'

export default function PostDetail({ id }) {
  const [post, setPost] = useState(undefined) // undefined = loading, null = not found

  useEffect(() => {
    if (!isConfigured) return setPost(null)
    getPost(id).then(setPost).catch(() => setPost(null))
  }, [id])

  return (
    <Section>
      <a href="#/news" className="font-bold text-brand">← वापस / Back</a>
      {post === undefined && <div className="mt-5"><Notice>लोड हो रहा है…</Notice></div>}
      {post === null && <div className="mt-5"><Notice tone="warn">यह पोस्ट नहीं मिली। Post not found.</Notice></div>}
      {post && (
        <article className="mx-auto mt-5 max-w-3xl">
          <p className="text-sm font-bold uppercase text-leaf">{post.category}</p>
          <h1 className="mt-1 text-3xl font-extrabold">{post.titleHi || post.title}</h1>
          {post.titleHi && <p className="text-lg text-brand">{post.title}</p>}
          <p className="text-sm text-muted">{formatDate(post.createdAt)}</p>
          {(post.image || post.youtubeId) && (
            <div className="my-5 overflow-hidden rounded-2xl"><PostMedia post={post} className="h-64 sm:h-96" /></div>
          )}
          <p className="mt-4 whitespace-pre-line leading-relaxed">{post.body}</p>
        </article>
      )}
    </Section>
  )
}
