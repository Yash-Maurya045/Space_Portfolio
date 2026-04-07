import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import { ThemeProvider } from './context/ThemeContext'
import Navbar          from './components/Navbar'
import Footer          from './components/Footer'
import Cursor          from './components/Cursor'
import StarField       from './components/StarField'
import LoadingScreen   from './components/LoadingScreen'
import PageTransition  from './components/PageTransition'

import Home     from './pages/Home'
import About    from './pages/About'
import Projects from './pages/Projects'
import Skills   from './pages/Skills'
import Contact  from './pages/Contact'
import Secret   from './pages/Secret'

import './index.css'

// Pages that shouldn't show footer
const NO_FOOTER_PATHS = ['/secret']

const AppRoutes = () => {
  const location = useLocation()
  const showFooter = !NO_FOOTER_PATHS.includes(location.pathname)

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <PageTransition><Home /></PageTransition>
          } />
          <Route path="/about" element={
            <PageTransition><About /></PageTransition>
          } />
          <Route path="/projects" element={
            <PageTransition><Projects /></PageTransition>
          } />
          <Route path="/skills" element={
            <PageTransition><Skills /></PageTransition>
          } />
          <Route path="/contact" element={
            <PageTransition><Contact /></PageTransition>
          } />
          <Route path="/secret" element={
            <PageTransition><Secret /></PageTransition>
          } />
          {/* 404 */}
          <Route path="*" element={
            <PageTransition>
              <div style={{
                minHeight: '100vh', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 20,
                fontFamily: 'var(--font-display)', textAlign: 'center', padding: 24
              }}>
                <div style={{ fontSize: '4rem' }}>🛸</div>
                <h1 style={{ color: 'var(--cyan)', fontSize: '3rem' }}>404</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Lost in space. This planet doesn't exist.</p>
                <a href="/" className="btn-neon">RETURN HOME</a>
              </div>
            </PageTransition>
          } />
        </Routes>
      </AnimatePresence>

      {showFooter && <Footer />}
    </>
  )
}

const App = () => {
  const [loading, setLoading] = useState(true)

  return (
    <ThemeProvider>
      {/* Global overlays */}
      <div className="scanline-overlay" />
      <div className="noise-overlay" />
      <Cursor />
      <StarField count={260} speed={0.2} shootingStars />

      {/* Loading screen */}
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      {/* App layout */}
      {!loading && (
        <>
          <Navbar />
          <main style={{ position: 'relative', zIndex: 'var(--z-content)' }}>
            <AppRoutes />
          </main>
        </>
      )}
    </ThemeProvider>
  )
}

export default App
