import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import './Navbar.css'

const navLinks = [
  { path: '/',        label: 'Home',     icon: '◉' },
  { path: '/about',   label: 'About',    icon: '◎' },
  { path: '/projects',label: 'Projects', icon: '◈' },
  { path: '/skills',  label: 'Skills',   icon: '◆' },
  { path: '/contact', label: 'Contact',  icon: '◇' },
]

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobile]   = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const { theme, toggleTheme }    = useTheme()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const el   = document.documentElement
      const pct  = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setScrollPct(isNaN(pct) ? 0 : pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobile(false) }, [location])

  return (
    <>
      {/* Scroll progress rocket */}
      <div className="scroll-progress-track">
        <motion.div
          className="scroll-progress-fill"
          style={{ width: `${scrollPct}%` }}
        />
        <motion.div
          className="scroll-rocket"
          style={{ left: `${scrollPct}%` }}
        >🚀</motion.div>
      </div>

      <motion.nav
        className={`space-nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-inner">
          {/* Logo */}
          <NavLink to="/" className="nav-logo">
            <div className="nav-logo-ship">
              <svg viewBox="0 0 30 40" fill="none">
                <path d="M15 2L24 28L15 23L6 28Z" fill="var(--cyan)"/>
                <path d="M6 28L1 36L8 32Z" fill="var(--purple)"/>
                <path d="M24 28L29 36L22 32Z" fill="var(--purple)"/>
                <circle cx="15" cy="16" r="4" fill="var(--bg-void)" stroke="var(--cyan)" strokeWidth="1"/>
                <circle cx="15" cy="16" r="2" fill="var(--cyan)" opacity="0.5"/>
              </svg>
            </div>
            <span className="nav-logo-text">
              <span className="logo-main">COSMO</span>
              <span className="logo-dot">.DEV</span>
            </span>
          </NavLink>

          {/* Desktop links */}
          <ul className="nav-links">
            {navLinks.map(({ path, label, icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-link-icon">{icon}</span>
                  <span className="nav-link-label">{label}</span>
                  <span className="nav-link-underline" />
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="nav-controls">
            {/* Theme toggle */}
            <button
              className="theme-toggle hoverable"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'space' ? 'Cyber' : 'Space'} Mode`}
            >
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'space' ? '☀' : '✦'}
              </motion.span>
              <span className="toggle-label">{theme === 'space' ? 'CYBER' : 'SPACE'}</span>
            </button>

            {/* Hamburger */}
            <button
              className={`hamburger ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobile(o => !o)}
              aria-label="Menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {navLinks.map(({ path, label, icon }, i) => (
                <motion.div
                  key={path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <NavLink
                    to={path}
                    className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
                  >
                    <span>{icon}</span> {label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

export default Navbar
