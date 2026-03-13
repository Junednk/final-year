import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import { Companies } from './pages/Companies'
import { Login, Register } from './pages/Auth'
import { Contact } from './pages/Contact'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), [pathname])
  return null
}

const NO_FOOTER = ['/login', '/register']

function Layout() {
  const { pathname } = useLocation()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/jobs"        element={<Jobs />} />
          <Route path="/jobs/:id"    element={<JobDetail />} />
          <Route path="/companies"   element={<Companies />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/login"       element={<Login />} />
          <Route path="/register"    element={<Register />} />
          <Route path="*"            element={<NotFound />} />
        </Routes>
      </main>
      {!NO_FOOTER.includes(pathname) && <Footer />}
    </div>
  )
}

function NotFound() {
  return (
    <div style={{
      paddingTop: '60px', minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '4rem 2rem',
    }}>
      <div style={{
        fontFamily: 'var(--mono)', fontWeight: 700,
        fontSize: 'clamp(5rem,15vw,10rem)',
        color: 'var(--border2)', lineHeight: 1, marginBottom: '1.5rem',
        letterSpacing: '-.06em',
      }}>404</div>
      <h2 style={{ fontWeight: 700, fontSize: '1.6rem', letterSpacing: '-.03em', marginBottom: '.75rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '2.5rem', maxWidth: '360px', lineHeight: 1.7 }}>
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="/" className="btn-cyan">← Back to Home</a>
        <a href="/jobs" className="btn-ghost">Browse Jobs</a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Layout />
    </BrowserRouter>
  )
}
