import { useEffect, useState } from 'react'
import { isConfigured } from '../firebase/config.js'
import { watchPosts } from '../firebase/posts.js'

export default function usePosts(types, count) {
  const [state, setState] = useState({ posts: [], loading: isConfigured, error: false })
  const key = types.join(',')

  useEffect(() => {
    if (!isConfigured) return
    return watchPosts(
      key.split(','),
      count,
      (posts) => setState({ posts, loading: false, error: false }),
      (err) => {
        console.error(err)
        setState({ posts: [], loading: false, error: true })
      },
    )
  }, [key, count])

  return state
}
