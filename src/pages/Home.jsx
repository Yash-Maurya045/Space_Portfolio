import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import './Home.css'

// Parallax nebula blobs
const NebulaBlob = ({ cx, cy, rx, ry, color, delay }) => (
  <motion.div
    className="nebula-blob"
    style={{ left: cx, top: cy, width: rx, height: ry, background: color }}
    animate={{ scale: [1, 1.1, 0.95, 1], opacity: [0.3, 0.55, 0.4, 0.3] }}
    transition={{ duration: 8 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
  />
)

// Floating planet
const FloatingPlanet = ({ size, color1, color2, x, y, delay, onClick, label }) => (
  <motion.div
    className="fp-planet hoverable"
    style={{ width: size, height: size, left: x, top: y }}
    animate={{ y: [0, -15, 0], rotate: [0, 2, -1, 0] }}
    transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    whileHover={{ scale: 1.15 }}
    onClick={onClick}
    title={label}
  >
    <div
      className="fp-planet-inner"
      style={{ background: `radial-gradient(circle at 35% 35%, ${color1}, ${color2})` }}
    >
      <div className="fp-ring" />
      <div className="fp-crater" />
    </div>
    {label && <span className="fp-label">{label}</span>}
  </motion.div>
)

// Animated spaceship SVG
const Spaceship = ({ launching }) => (
  <motion.div
    className="hero-ship"
    animate={launching
      ? { y: -600, scale: 0.5, opacity: 0 }
      : { y: [0, -20, 0], rotate: [0, 1, -0.5, 0] }
    }
    transition={launching
      ? { duration: 1.2, ease: [0.4, 0, 0.2, 1] }
      : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
    }
  >
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Engine glow */}
      <ellipse cx="60" cy="128" rx="18" ry="10" fill="rgba(255,45,110,0.3)" />
      {/* Exhaust flames */}
      <motion.ellipse
        cx="60" cy="130" rx="8" ry="16"
        fill="url(#flameGrad)"
        animate={{ ry: [16, 22, 14, 18], opacity: [0.8, 1, 0.7, 0.9] }}
        transition={{ duration: 0.4, repeat: Infinity }}
      />
      {/* Main body */}
      <path d="M60 8 L88 95 L60 82 L32 95 Z" fill="url(#bodyGrad)" />
      {/* Left wing */}
      <path d="M32 95 L8 128 L28 112 L36 100 Z" fill="url(#wingGrad)" />
      {/* Right wing */}
      <path d="M88 95 L112 128 L92 112 L84 100 Z" fill="url(#wingGrad)" />
      {/* Cockpit window */}
      <ellipse cx="60" cy="55" rx="14" ry="18" fill="url(#windowGrad)" />
      <ellipse cx="55" cy="50" rx="5" ry="6" fill="rgba(255,255,255,0.2)" />
      {/* Fuselage line */}
      <line x1="60" y1="8" x2="60" y2="82" stroke="rgba(0,245,255,0.2)" strokeWidth="1" />
      {/* Detail lines */}
      <path d="M45 75 L40 90" stroke="rgba(0,245,255,0.4)" strokeWidth="0.8" />
      <path d="M75 75 L80 90" stroke="rgba(0,245,255,0.4)" strokeWidth="0.8" />
      {/* Wing lights */}
      <circle cx="12" cy="124" r="3" fill="#ff2d6e">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="108" cy="124" r="3" fill="#00f5ff">
        <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f4ff" />
          <stop offset="50%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#00b4c8" />
        </linearGradient>
        <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7b2fff" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <radialGradient id="windowGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="50%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#0a1628" />
        </radialGradient>
        <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff2d6e" />
          <stop offset="50%" stopColor="#ff6b00" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  </motion.div>
)

// Typewriter hook
const useTypewriter = (texts, speed = 80) => {
  const [displayed, setDisplayed] = useState('')
  const [idx, setIdx]             = useState(0)
  const [charIdx, setCharIdx]     = useState(0)
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const current = texts[idx]
    let timeout
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setIdx(i => (i + 1) % texts.length)
    }
    setDisplayed(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, idx, texts, speed])

  return displayed
}

const Home = () => {
  const navigate     = useNavigate()
  const [launching, setLaunching] = useState(false)
  const [easterClick, setEasterClick] = useState(0)
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const roles = [
    'MCA Student',
    'Frontend Developer',
    'Space Enthusiast',
    'UI/UX Designer',
    'React Developer',
  ]
  const currentRole = useTypewriter(roles, 75)

  const handleLaunch = () => {
    setLaunching(true)
    setTimeout(() => navigate('/about'), 1200)
  }

  // Easter egg: click a hidden star 5 times
  const handleEasterStar = () => {
    const next = easterClick + 1
    setEasterClick(next)
    if (next >= 5) navigate('/secret')
  }

  return (
    <div className="home-page" ref={containerRef}>
      {/* Nebula background blobs */}
      <div className="nebula-layer" style={{ y: bgY }}>
        <NebulaBlob cx="10%" cy="20%" rx="500px" ry="400px"
          color="radial-gradient(ellipse, rgba(123,47,255,0.18), transparent)"
          delay={0} />
        <NebulaBlob cx="60%" cy="60%" rx="600px" ry="500px"
          color="radial-gradient(ellipse, rgba(0,245,255,0.1), transparent)"
          delay={3} />
        <NebulaBlob cx="75%" cy="5%" rx="400px" ry="300px"
          color="radial-gradient(ellipse, rgba(255,45,110,0.1), transparent)"
          delay={1.5} />
      </div>

      {/* Floating background planets */}
      <div className="planets-layer">
        <FloatingPlanet size="90px" color1="#a78bfa" color2="#4c1d95"
          x="8%" y="15%" delay={0}
          onClick={() => navigate('/projects')} label="Projects" />
        <FloatingPlanet size="55px" color1="#f87171" color2="#7f1d1d"
          x="82%" y="25%" delay={1.2}
          onClick={() => navigate('/skills')} label="Skills" />
        <FloatingPlanet size="70px" color1="#34d399" color2="#064e3b"
          x="88%" y="65%" delay={2.5}
          onClick={() => navigate('/contact')} label="Contact" />
        <FloatingPlanet size="40px" color1="#fbbf24" color2="#78350f"
          x="5%" y="75%" delay={0.8} />
      </div>

      {/* Hidden easter egg star */}
      <motion.button
        className="easter-star"
        onClick={handleEasterStar}
        animate={{ opacity: [0.08, 0.25, 0.08] }}
        transition={{ duration: 4, repeat: Infinity }}
        title={easterClick > 0 ? `${5 - easterClick} more...` : ''}
      >★</motion.button>

      {/* ── HERO ── */}
      <div className="hero-container">
        <div className="hero-content">
          {/* Eyebrow */}
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="eyebrow-line" />
            <span>HELLO, I'M LAUNCHING FROM EARTH</span>
            <span className="eyebrow-line" />
          </motion.div>

          {/* Name */}
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Welcome to<br />
            <span className="hero-name-glow">My Universe</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span className="role-prefix">{'>'} </span>
            <span className="role-text">{currentRole}</span>
            <span className="role-cursor">|</span>
          </motion.div>

          {/* Description */}
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            Crafting digital experiences that transcend gravity.
            A developer navigating the cosmos of code, design, and innovation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <button className="btn-launch hoverable" onClick={handleLaunch}>
              <span className="btn-launch-icon">🚀</span>
              <span>BEGIN JOURNEY</span>
              <span className="btn-launch-glow" />
            </button>
            <button
              className="btn-neon hoverable"
              onClick={() => navigate('/projects')}
            >
              VIEW PROJECTS
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            {[
              { val: '15+', label: 'Projects' },
              { val: '2+',  label: 'Years Coding' },
              { val: '10+', label: 'Technologies' },
            ].map(({ val, label }) => (
              <div key={label} className="hero-stat">
                <span className="stat-val">{val}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Spaceship */}
        <motion.div
          className="hero-ship-wrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Spaceship launching={launching} />

          {/* Orbit rings */}
          <div className="orbit-rings">
            <div className="orbit-ring ring-1">
              <div className="orbit-dot dot-cyan" />
            </div>
            <div className="orbit-ring ring-2">
              <div className="orbit-dot dot-purple" />
            </div>
          </div>

          {/* Info tags floating around */}
          {[
            { label: 'React.js',    angle: -30, r: 160 },
            { label: 'JavaScript',  angle: 60,  r: 155 },
            { label: 'CSS/SASS',    angle: 140, r: 150 },
            { label: 'Node.js',     angle: 220, r: 160 },
          ].map(({ label, angle, r }) => (
            <motion.div
              key={label}
              className="orbit-tag"
              style={{
                left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * r}px)`,
                top:  `calc(50% + ${Math.sin((angle * Math.PI) / 180) * r}px)`,
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3 + angle * 0.01, repeat: Infinity }}
            >
              {label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-hint-line" />
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-hint-line" />
      </motion.div>

      {/* Grid overlay */}
      <div className="hero-grid-overlay" />
    </div>
  )
}

export default Home
