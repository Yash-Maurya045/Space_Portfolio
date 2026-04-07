import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import './Contact.css'

const socialLinks = [
  { icon: '◈', label: 'GitHub',   href: '#', color: '#00f5ff' },
  { icon: '◉', label: 'LinkedIn', href: '#', color: '#7b2fff' },
  { icon: '◆', label: 'Twitter',  href: '#', color: '#ff2d6e' },
  { icon: '◇', label: 'Email',    href: 'mailto:hello@cosmo.dev', color: '#ffd700' },
]

const Contact = () => {
  const [form, setForm]         = useState({ name: '', email: '', message: '' })
  const [errors, setErrors]     = useState({})
  const [status, setStatus]     = useState('idle')   // idle | launching | sent
  const [focused, setFocused]   = useState(null)
  const formRef  = useRef(null)
  const inView   = useInView(formRef, { once: true, margin: '-80px' })

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name    = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setStatus('launching')
    setTimeout(() => setStatus('sent'), 1800)
  }

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const reset = () => {
    setForm({ name: '', email: '', message: '' })
    setStatus('idle')
  }

  return (
    <div className="contact-page page-wrapper">
      {/* Background elements */}
      <div className="contact-nebula-a" />
      <div className="contact-nebula-b" />
      <div className="station-ring ring-outer" />
      <div className="station-ring ring-inner" />

      <div className="container-space">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-eyebrow">CONTACT SPACE STATION</p>
          <h2 className="section-title">Send a Transmission</h2>
          <p className="contact-subtitle">
            Your message will travel at the speed of light
          </p>
        </motion.div>

        <div className="contact-grid" ref={formRef}>
          {/* ── Left Panel: Info ── */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Station illustration */}
            <div className="station-visual">
              <motion.div
                className="station-ship"
                animate={{ y: [0, -12, 0], rotate: [-1, 1, -1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 80 80" fill="none">
                  {/* Station arms */}
                  <rect x="8" y="35" width="20" height="10" rx="2"
                    fill="rgba(0,245,255,0.3)" stroke="var(--cyan)" strokeWidth="0.8" />
                  <rect x="52" y="35" width="20" height="10" rx="2"
                    fill="rgba(0,245,255,0.3)" stroke="var(--cyan)" strokeWidth="0.8" />
                  {/* Core */}
                  <rect x="28" y="22" width="24" height="36" rx="4"
                    fill="rgba(123,47,255,0.4)" stroke="var(--purple)" strokeWidth="1" />
                  {/* Windows */}
                  <rect x="32" y="27" width="7" height="5" rx="1"
                    fill="var(--cyan)" opacity="0.7" />
                  <rect x="41" y="27" width="7" height="5" rx="1"
                    fill="var(--cyan)" opacity="0.5" />
                  <rect x="32" y="36" width="16" height="8" rx="2"
                    fill="rgba(0,245,255,0.2)" stroke="var(--cyan)" strokeWidth="0.5" />
                  {/* Solar panels */}
                  <rect x="4"  y="38" width="5" height="4"  rx="0.5" fill="var(--purple)" opacity="0.8" />
                  <rect x="71" y="38" width="5" height="4"  rx="0.5" fill="var(--purple)" opacity="0.8" />
                  {/* Antenna */}
                  <line x1="40" y1="22" x2="40" y2="10" stroke="var(--cyan)" strokeWidth="0.8" />
                  <circle cx="40" cy="9" r="2" fill="var(--pink)">
                    <animate attributeName="opacity" values="1;0.2;1" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </motion.div>
            </div>

            {/* Info cards */}
            <div className="info-cards">
              {[
                { icon: '📡', label: 'Frequency', val: 'hello@cosmo.dev' },
                { icon: '🌍', label: 'Base',      val: 'India, Earth' },
                { icon: '⚡', label: 'Response',  val: '< 24 hours' },
                { icon: '🚀', label: 'Status',    val: 'Open to Work' },
              ].map(({ icon, label, val }) => (
                <div key={label} className="glass-panel info-card">
                  <span className="info-icon">{icon}</span>
                  <div>
                    <p className="info-label">{label}</p>
                    <p className="info-val">{val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social orbiters */}
            <div className="social-orbit-wrap">
              <p className="social-heading">SIGNAL CHANNELS</p>
              <div className="social-icons">
                {socialLinks.map(({ icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    className="social-icon-btn hoverable"
                    style={{ '--sc': color }}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    title={label}
                  >
                    <span className="sib-icon">{icon}</span>
                    <span className="sib-label">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right Panel: Form ── */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-panel form-panel">
              {/* Panel header */}
              <div className="form-panel-header">
                <div className="fph-dots">
                  <span />
                  <span style={{ background: 'var(--purple)' }} />
                  <span style={{ background: 'var(--pink)' }} />
                </div>
                <span className="fph-title">TRANSMISSION.INIT</span>
              </div>

              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  /* ── Success State ── */
                  <motion.div
                    key="sent"
                    className="form-success"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.div
                      className="success-icon"
                      animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >🚀</motion.div>
                    <h3 className="success-title">Transmission Sent!</h3>
                    <p className="success-desc">
                      Your message is traveling through space at the speed of light.
                      I'll respond within 24 hours.
                    </p>
                    <button className="btn-neon hoverable" onClick={reset}>
                      SEND ANOTHER
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    className="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name */}
                    <div className={`form-field ${focused === 'name' ? 'focused' : ''} ${errors.name ? 'error' : ''}`}>
                      <label className="field-label">COMMANDER NAME</label>
                      <input
                        type="text"
                        className="field-input"
                        placeholder="Your name..."
                        value={form.name}
                        onChange={e => handleChange('name', e.target.value)}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                      />
                      <div className="field-underline" />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className={`form-field ${focused === 'email' ? 'focused' : ''} ${errors.email ? 'error' : ''}`}>
                      <label className="field-label">SIGNAL FREQUENCY (EMAIL)</label>
                      <input
                        type="email"
                        className="field-input"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => handleChange('email', e.target.value)}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                      />
                      <div className="field-underline" />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    {/* Message */}
                    <div className={`form-field ${focused === 'message' ? 'focused' : ''} ${errors.message ? 'error' : ''}`}>
                      <label className="field-label">TRANSMISSION CONTENT</label>
                      <textarea
                        className="field-input field-textarea"
                        placeholder="Your message to the cosmos..."
                        rows={5}
                        value={form.message}
                        onChange={e => handleChange('message', e.target.value)}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                      />
                      <div className="field-underline" />
                      {errors.message && <span className="field-error">{errors.message}</span>}
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      className={`submit-btn hoverable ${status === 'launching' ? 'launching' : ''}`}
                      disabled={status === 'launching'}
                      whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <AnimatePresence mode="wait">
                        {status === 'launching' ? (
                          <motion.span
                            key="launching"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="btn-inner"
                          >
                            <motion.span
                              animate={{ y: [-2, -20], opacity: [1, 0] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            >🚀</motion.span>
                            <span>LAUNCHING...</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="btn-inner"
                          >
                            <span>🚀</span>
                            <span>LAUNCH TRANSMISSION</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <span className="submit-glow" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
