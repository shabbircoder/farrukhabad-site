import { useState } from 'react'
import { Notice } from '../components/ui.jsx'
import { postCategories } from '../data/content.js'
import { createPost, updatePost } from '../firebase/posts.js'
import { compressImage, youtubeId } from './imageTools.js'

const input = 'mt-1 min-h-11 w-full rounded-lg border border-line px-3 py-2 font-normal'

export default function PostForm({ post, onDone }) {
  const [type, setType] = useState(post?.type ?? 'news')
  const [image, setImage] = useState(post?.image ?? '')
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)

  async function pickImage(e) {
    const file = e.target.files[0]
    if (!file) return
    setBusy(true)
    try {
      setImage(await compressImage(file))
      setMessage(null)
    } catch (err) {
      setMessage({ tone: 'error', text: err.message })
    }
    setBusy(false)
  }

  async function submit(e) {
    e.preventDefault()
    const formElement = e.currentTarget
    const form = new FormData(formElement)
    const link = (form.get('video') ?? '').trim()
    const videoId = youtubeId(link)
    if (type === 'video' && !videoId) return setMessage({ tone: 'error', text: 'Paste a valid YouTube link.' })
    if (type === 'photo' && !image) return setMessage({ tone: 'error', text: 'Choose a photo.' })

    const data = {
      type,
      title: form.get('title').trim(),
      titleHi: form.get('titleHi').trim(),
      category: form.get('category'),
      body: form.get('body').trim(),
      image: type === 'video' ? '' : image,
      youtubeId: type === 'video' ? videoId : '',
    }
    if (!data.title) return setMessage({ tone: 'error', text: 'Title is required.' })

    setBusy(true)
    try {
      if (post) {
        await updatePost(post.id, data)
        onDone()
      } else {
        await createPost(data)
        formElement.reset()
        setImage('')
      }
      setMessage({ tone: 'success', text: 'Published. It is now live on the website.' })
    } catch (err) {
      setMessage({ tone: 'error', text: err.message })
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl bg-white p-5 text-sm font-semibold">
      <h2 className="text-lg font-bold">{post ? 'Edit post' : 'New post'}</h2>
      <label className="block">Type
        <select value={type} onChange={(e) => setType(e.target.value)} className={input}>
          <option value="news">News / समाचार</option>
          <option value="video">Video / वीडियो</option>
          <option value="photo">Gallery photo / फ़ोटो</option>
        </select>
      </label>
      <label className="block">Title (English)<input name="title" required maxLength={200} defaultValue={post?.title} className={input} /></label>
      <label className="block">शीर्षक (हिंदी)<input name="titleHi" maxLength={200} defaultValue={post?.titleHi} className={input} /></label>
      <label className="block">Category
        <select name="category" defaultValue={post?.category} className={input}>
          {postCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="block">Details<textarea name="body" rows={5} maxLength={5000} defaultValue={post?.body} className={input} /></label>
      {type === 'video' ? (
        <label className="block">YouTube link<input name="video" type="url" defaultValue={post?.youtubeId ? `https://youtu.be/${post.youtubeId}` : ''} className={input} /></label>
      ) : (
        <label className="block">Photo<input type="file" accept="image/*" onChange={pickImage} className={input} /></label>
      )}
      {type !== 'video' && image && (
        <div>
          <img src={image} alt="Preview" className="h-32 rounded-lg" />
          <button type="button" onClick={() => setImage('')} className="mt-1 text-red-700 underline">Remove photo</button>
        </div>
      )}
      {message && <Notice tone={message.tone}>{message.text}</Notice>}
      <div className="flex gap-3">
        <button disabled={busy} className="min-h-11 flex-1 rounded-xl bg-navy font-bold text-white disabled:opacity-50">{busy ? 'Please wait…' : post ? 'Save changes' : 'Publish'}</button>
        {post && <button type="button" onClick={onDone} className="rounded-xl border px-4">Cancel</button>}
      </div>
    </form>
  )
}
