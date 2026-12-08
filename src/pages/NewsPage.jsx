import { useState } from 'react'
import NewsGrid from '../components/NewsGrid.jsx'
import { Heading, Notice, Section } from '../components/ui.jsx'
import usePosts from '../hooks/usePosts.js'

const PAGE_SIZE = 12

export default function NewsPage() {
  const [count, setCount] = useState(PAGE_SIZE)
  const { posts, loading, error } = usePosts(['news', 'video'], count)

  return (
    <Section>
      <a href="#updates" className="font-bold text-brand">← वापस / Back</a>
      <div className="mt-4">
        <Heading en="News & Videos" hi="समाचार और वीडियो" />
      </div>
      <div className="my-6">
        {loading && <Notice>लोड हो रहा है…</Notice>}
        {error && <Notice tone="error">Updates could not be loaded.</Notice>}
        {!loading && !error && posts.length === 0 && <Notice>अभी कोई समाचार नहीं है। No updates yet.</Notice>}
      </div>
      <NewsGrid posts={posts} />
      {posts.length === count && (
        <button type="button" onClick={() => setCount(count + PAGE_SIZE)} className="mx-auto mt-8 block min-h-11 rounded-xl border border-brand px-6 font-bold text-brand">और लोड करें / Load more</button>
      )}
    </Section>
  )
}