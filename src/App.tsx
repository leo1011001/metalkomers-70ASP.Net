import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function PageFade({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-fade">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <Header />
        <PageFade>
          <Routes>
            <Route path="/"        element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery"  element={<Gallery />} />
            <Route path="/contact"  element={<Contact />} />
            <Route path="/privacy"  element={<Privacy />} />
          </Routes>
        </PageFade>
        <Footer />
        <BackToTop />
        <CookieBanner />
      </div>
    </BrowserRouter>
  )
}
