import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useSiteEffects from '../hooks/useSiteEffects.js'

export default function Layout() {
  useSiteEffects()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//') || a.target === '_blank') return
      e.preventDefault()
      if (href.startsWith('#')) {
        const el = document.getElementById(href.slice(1))
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" className="page-main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
