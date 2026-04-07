import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './LoadingScreen.css'

const LoadingScreen = ({ onDone }) => {
  const [progress, setProgress]   = useState(0)
  const [phase, setPhase]         = useState('warp')   // warp → text → done
  const [warpLines, setWarpLines] = useState([])

  // Generate warp lines
  useEffect(() => {
    const lines = Array.from({ length: 80 }, (_, i) => ({
      id:       i,
      y:        Math.random() * 100,
      duration: Math.random() * 0.8 + 0.3,
      delay:    Math.random() * 1.2,
      width:    Math.random() * 200 + 50,
      opacity:  Math.random() * 0.8 + 0.2,
    }))
    setWarpLines(lines)
  }, [])

  // Progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + Math.random() * 8 + 2
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setPhase('text'), 200)
          return 100
        }
        return next
      })
    }, 60)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (phase === 'text') {
      setTimeout(() => {
        setPhase('done')
        setTimeout(onDone, 600)
      }, 1200)
    }
  }, [phase])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Warp lines */}
          <div className="warp-container">
            {warpLines.map(line => (
              <div
                key={line.id}
                className="warp-line"
                style={{
                  top:           `${line.y}%`,
                  width:         `${line.width}px`,
                  opacity:       line.opacity,
                  animationDuration: `${line.duration}s`,
                  animationDelay:    `${line.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Center content */}
          <div className="loading-center">
            {/* Spaceship SVG */}
            <motion.div
              className="loading-ship"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Body */}
                <path d="M40 5 L58 60 L40 52 L22 60 Z" fill="#00f5ff" opacity="0.9"/>
                {/* Wings */}
                <path d="M22 60 L5 80 L22 72 Z" fill="#7b2fff" opacity="0.8"/>
                <path d="M58 60 L75 80 L58 72 Z" fill="#7b2fff" opacity="0.8"/>
                {/* Window */}
                <circle cx="40" cy="35" r="8" fill="#0a1628" stroke="#00f5ff" strokeWidth="1.5"/>
                <circle cx="40" cy="35" r="4" fill="#00f5ff" opacity="0.4"/>
                {/* Exhaust */}
                <ellipse cx="40" cy="56" rx="6" ry="4" fill="#ff2d6e" opacity="0.7"/>
              </svg>
            </motion.div>

            {/* Title */}
            <motion.div
              className="loading-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase === 'warp' ? [0, 1] : 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="loading-brand">SPACE</span>
              <span className="loading-sub">PORTFOLIO</span>
            </motion.div>

            {/* Progress */}
            <div className="loading-bar-wrap">
              <div className="loading-bar-track">
                <motion.div
                  className="loading-bar-fill"
                  style={{ width: `${progress}%` }}
                />
                <div className="loading-bar-glow" style={{ left: `${progress}%` }} />
              </div>
              <div className="loading-pct">{Math.round(progress)}%</div>
            </div>

            {/* Status text */}
            <motion.p
              className="loading-status"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {progress < 30  ? '// INITIALIZING NAVIGATION SYSTEMS...'
               : progress < 60 ? '// CALIBRATING WARP DRIVE...'
               : progress < 85 ? '// CHARTING COURSE THROUGH GALAXY...'
               : '// READY FOR LAUNCH'}
            </motion.p>
          </div>

          {/* Corner decorations */}
          <div className="loading-corner top-left" />
          <div className="loading-corner top-right" />
          <div className="loading-corner bottom-left" />
          <div className="loading-corner bottom-right" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
