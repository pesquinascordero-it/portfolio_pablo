import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import { ScrollToTop } from './ScrollToTop'

function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const mainClass = `site-main ${isHome ? 'site-main--home' : ''}`

  // Measure header height on mount and update CSS variable
  useEffect(() => {
    const measureHeader = () => {
      const header = document.querySelector('.site-header') as HTMLElement
      if (header) {
        const height = header.offsetHeight
        document.documentElement.style.setProperty('--header-h', `${height}px`)
      }
    }

    // Measure on mount
    measureHeader()

    // Also measure on resize in case header height changes
    window.addEventListener('resize', measureHeader)
    return () => window.removeEventListener('resize', measureHeader)
  }, [])

  return (
    <>
      <Header />
      <main className={mainClass}>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default Layout
