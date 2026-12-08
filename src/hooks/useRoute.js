import { useEffect, useState } from 'react'

// "#/admin" is a page; "#about" is a section on the home page.
export default function useRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const isPage = hash.startsWith('#/')
  const [page = '', id = ''] = isPage ? hash.slice(2).split('/') : []

  useEffect(() => {
    if (isPage) window.scrollTo(0, 0)
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, isPage])

  return { page, id }
}
