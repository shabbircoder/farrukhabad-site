import { useEffect, useState } from 'react'
import { Notice } from '../components/ui.jsx'
import { logoutAdmin } from '../firebase/auth.js'
import { admin } from '../firebase/config.js'
import { watchPosts } from '../firebase/posts.js'
import PollPanel from './PollPanel.jsx'
import PostForm from './PostForm.jsx'
import PostList from './PostList.jsx'

export default function Dashboard() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)

  useEffect(
    () => watchPosts(['news', 'video', 'photo'], 50, setPosts, (e) => setError(e.message), admin.db),
    [],
  )

  return (
    <div className="min-h-screen bg-mist">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-navy px-5 py-4 text-white">
        <h1 className="text-xl font-extrabold">DR. XYZ Admin</h1>
        <div className="flex gap-3">
          <a href="#home" className="rounded-lg border border-white/40 px-4 py-2">View website</a>
          <button type="button" onClick={logoutAdmin} className="rounded-lg bg-saffron px-4 py-2 font-bold text-navy">Sign out</button>
        </div>
      </header>
      <main className="mx-auto grid max-w-7xl gap-5 p-4 sm:p-6 lg:grid-cols-2">
        {error && <div className="lg:col-span-2"><Notice tone="error">{error}</Notice></div>}
        <PostForm key={editing?.id ?? 'new'} post={editing} onDone={() => setEditing(null)} />
        <PollPanel />
        <div className="lg:col-span-2"><PostList posts={posts} onEdit={(p) => { setEditing(p); window.scrollTo(0, 0) }} /></div>
      </main>
    </div>
  )
}
