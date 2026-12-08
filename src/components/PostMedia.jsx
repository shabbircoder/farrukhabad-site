import { useState } from 'react'

// YouTube loads only after the visitor presses play.
export default function PostMedia({ post, className = 'h-48' }) {
  const [playing, setPlaying] = useState(false)

  if (post.youtubeId) {
    if (playing) {
      return (
        <iframe
          className="aspect-video w-full"
          src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}?autoplay=1`}
          title={post.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )
    }
    return (
      <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${post.title}`} className={`relative block w-full ${className}`}>
        <img src={`https://i.ytimg.com/vi/${post.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
        <span className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-navy/85 text-xl text-white">▶</span>
      </button>
    )
  }
  if (post.image) {
    return <img src={post.image} alt={post.title} loading="lazy" className={`w-full bg-slate-100 object-contain ${className}`} />
  }
  return <div aria-hidden="true" className={`bg-linear-135 from-brand to-slate-400 ${className}`} />
}
