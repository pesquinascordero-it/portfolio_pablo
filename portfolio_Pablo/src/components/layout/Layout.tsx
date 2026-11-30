import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import { CustomCursor } from './CustomCursor'
import { ScrollToTop } from './ScrollToTop'

function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const mainClass = `site-main ${isHome ? 'site-main--home' : ''}`

  return (
    <>
      <CustomCursor />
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
