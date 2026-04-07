import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import './Secret.css'

// Particle explosion on mount
const Particle = ({ index }) => {
  const angle   = (index / 40) * 360
  const radius  = 80 + Math.random() * 200
  const px = Math.cos((angle * Math.PI) / 180) * radius
  const py = Math.sin((angle * Math.PI) / 180) * radius
  const colors  = ['#00f5ff', '#7b2fff', '#ff2d6e', '#ffd700', '#34d399']
  const color   = colors[index % colors.length]
  const size    = Math.random() * 8 + 3

  return (
    <motion.div
      className="secret-particle"
      style={{ background: color, width: size, height: size, boxShadow: `0 0 ${size * 2}px ${color}` }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={{ x: px, y: py, opacity: 0, scale: 0 }}
      transition={{ duration: 1.5 + Math.random(), ease: 'easeOut', delay: Math.random() * 0.3 }}
    />
  )
}

// Stars generated on this page
const FloatingStar = ({ x, y, size, color, delay }) => (
  <motion.div
    className="f-star"
    style={{ left: x, top: y, fontSize: size, color }}
    animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4], rotate: [0, 180, 360] }}
    transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
  >✦</motion.div>
)

const starData = Array.from({ length: 25 }, (_, i) => ({
  x: `${Math.random() * 90}%`,
  y: `${Math.random() * 90}%`,
  size: `${Math.random() * 20 + 8}px`,
  color: ['#00f5ff', '#7b2fff', '#ff2d6e', '#ffd700', '#34d399'][i % 5],
  delay: Math.random() * 3,
}))

const Secret = () => {
  const navigate  = useNavigate()
  const [phase, setPhase]   = useState('explode')   // explode → reveal → idle
  const [showParticles, setShowParticles] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'), 800)
    const t2 = setTimeout(() => setPhase('idle'), 1600)
    const t3 = setTimeout(() => setShowParticles(false), 2000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div className="secret-page">
      {/* Starfield */}
      {starData.map((s, i) => <FloatingStar key={i} {...s} />)}

      {/* Galaxy vortex background */}
      <div className="galaxy-vortex">
        <motion.div
          className="vortex-ring vr-1"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="vortex-ring vr-2"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="vortex-ring vr-3"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <div className="vortex-core" />
      </div>

      {/* Explosion particles */}
      {showParticles && (
        <div className="particles-center">
          {Array.from({ length: 40 }, (_, i) => <Particle key={i} index={i} />)}
        </div>
      )}

      {/* Main content */}
      <AnimatePresence>
        {phase !== 'explode' && (
          <motion.div
            className="secret-content"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <motion.div
              className="secret-badge"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🌌
            </motion.div>

            {/* Title */}
            <motion.h1
              className="secret-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              You discovered
              <span className="secret-highlight"> a hidden galaxy!</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="secret-sub"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              You clicked the mysterious star 5 times — your curiosity knows no bounds.
              This proves you're exactly the kind of explorer we need in space!
            </motion.p>

            {/* Secret message */}
            <motion.div
              className="glass-panel secret-msg"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="secret-msg-header">
                <span className="smh-icon">📡</span>
                <span className="smh-title">INTERCEPTED TRANSMISSION</span>
              </div>
              <div className="secret-msg-body">
                <p className="secret-code">
                  <span className="sc-line">
                    <span className="sc-prefix">&gt;&gt;</span>
                    <span className="sc-text"> Thank you for exploring every corner.</span>
                  </span>
                  <span className="sc-line">
                    <span className="sc-prefix">&gt;&gt;</span>
                    <span className="sc-text"> Only the best developers notice the details.</span>
                  </span>
                  <span className="sc-line">
                    <span className="sc-prefix">&gt;&gt;</span>
                    <span className="sc-text"> You've unlocked: <span style={{ color: 'var(--gold)' }}>COSMIC EXPLORER</span> badge.</span>
                  </span>
                  <span className="sc-line">
                    <span className="sc-prefix">&gt;&gt;</span>
                    <span className="sc-text"> Remember: the best code has easter eggs.</span>
                  </span>
                </p>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              className="achievements"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              {[
                { icon: '🌌', label: 'Hidden Galaxy',    desc: 'Found the secret page' },
                { icon: '🔭', label: 'Star Gazer',       desc: 'Clicked the star 5x' },
                { icon: '🚀', label: 'Cosmic Explorer',  desc: 'Master of curiosity' },
              ].map(({ icon, label, desc }) => (
                <motion.div
                  key={label}
                  className="achievement-badge glass-panel"
                  whileHover={{ scale: 1.05, y: -4 }}
                >
                  <span className="ach-icon">{icon}</span>
                  <div>
                    <p className="ach-label">{label}</p>
                    <p className="ach-desc">{desc}</p>
                  </div>
                  <span className="ach-check">✓</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Actions */}
            <motion.div
              className="secret-actions"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <button className="btn-launch hoverable" onClick={() => navigate('/')}>
                <span>🚀</span>
                <span>RETURN TO HOME</span>
              </button>
              <button
                className="btn-neon hoverable"
                onClick={() => navigate('/contact')}
              >
                CONTACT ME
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Secret
