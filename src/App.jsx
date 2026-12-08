import { lazy, Suspense } from 'react'
import useRoute from './hooks/useRoute.js'
import GalleryPage from './pages/GalleryPage.jsx'
import Home from './pages/Home.jsx'
import NewsPage from './pages/NewsPage.jsx'
import PolicyDetail from './pages/PolicyDetail.jsx'
import PostDetail from './pages/PostDetail.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Footer from './sections/Footer.jsx'
import Header from './sections/Header.jsx'

// Admin code is downloaded only when someone opens #/admin.
const AdminPage = lazy(() => import('./admin/AdminPage.jsx'))

export default function App() {
  const { page, id } = useRoute()

  if (page === 'admin') {
    return (
      <Suspense fallback={<p className="p-8">Loading…</p>}>
        <AdminPage />
      </Suspense>
    )
  }

  const pages = {
    post: <PostDetail key={id} id={id} />,
    policy: <PolicyDetail id={id} />,
    gallery: <GalleryPage />,
    news: <NewsPage />,
    privacy: <Privacy />,
    terms: <Terms />,
  }

  return (
    <>
      <Header />
      <main>{pages[page] ?? <Home />}</main>
      <Footer />
    </>
  )
}
