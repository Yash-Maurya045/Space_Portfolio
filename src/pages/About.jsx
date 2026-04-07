import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import './About.css'

const skills = ['React.js', 'JavaScript', 'HTML/CSS', 'Node.js', 'Python', 'Git', 'Bootstrap', 'Figma']

const timelineItems = [
  {
    year: '2024 — Present',
    title: 'MCA — Master of Computer Applications',
    org: 'University Name',
    desc: 'Specializing in advanced web technologies, AI/ML fundamentals, and software engineering.',
    icon: '🎓',
  },
  {
    year: '2021 — 2024',
    title: 'BCA — Bachelor of Computer Applications',
    org: 'University Name',
    desc: 'Graduated with distinction. Built strong foundation in DSA, DBMS, and web development.',
    icon: '📚',
  },
  {
    year: '2022',
    title: 'Frontend Freelancer',
    org: 'Self-employed',
    desc: 'Delivered 10+ responsive websites for clients across various industries.',
    icon: '💼',
  },
]

const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const initial = {
    opacity: 0,
    y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
    x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
  }
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

const About = () => {
  const planetRef   = useRef(null)
  const sectionRef  = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const planetScale = useTransform(scrollYProgress, [0, 0.4], [0.7, 1.2])
  const planetOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  return (
    <div className="about-page page-wrapper" ref={sectionRef}>
      {/* Decorative nebula */}
      <div className="about-nebula" />

      <div className="container-space">
        {/* Section header */}
        <FadeIn>
          <div className="section-header">
            <p className="section-eyebrow">ABOUT PLANET</p>
            <h2 className="section-title">Who Am I?</h2>
            <p className="about-subtitle">
              A developer orbiting the frontiers of technology
            </p>
          </div>
        </FadeIn>

        <div className="about-grid">
          {/* ── Planet Visual ── */}
          <motion.div
            className="planet-showcase"
            style={{ scale: planetScale, opacity: planetOpacity }}
          >
            <div className="planet-container">
              {/* Glow */}
              <div className="planet-glow" />
              {/* Atmosphere */}
              <div className="planet-atmosphere" />
              {/* Main planet */}
              <div className="main-planet" ref={planetRef}>
                <div className="planet-surface">
                  <div className="planet-band band-1" />
                  <div className="planet-band band-2" />
                  <div className="planet-highlight" />
                  <div className="planet-shadow-inner" />
                  {/* Craters */}
                  <div className="crater c1" />
                  <div className="crater c2" />
                  <div className="crater c3" />
                </div>
              </div>
              {/* Ring */}
              <div className="planet-ring-outer">
                <div className="planet-ring" />
              </div>
              {/* Orbiting moon */}
              <div className="moon-orbit">
                <div className="moon" />
              </div>
            </div>

            {/* Skill badges orbiting */}
            {skills.slice(0, 6).map((skill, i) => {
              const angle = (i / 6) * 360 - 90
              const r = 175
              return (
                <motion.div
                  key={skill}
                  className="skill-orbit-badge"
                  style={{
                    left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * r}px)`,
                    top:  `calc(50% + ${Math.sin((angle * Math.PI) / 180) * r}px)`,
                  }}
                  animate={{
                    scale:   [1, 1.08, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                >
                  {skill}
                </motion.div>
              )
            })}
          </motion.div>

          {/* ── Info Panels ── */}
          <div className="about-info">
            {/* Intro panel */}
            <FadeIn delay={0.1} direction="right">
              <div className="glass-panel holo-panel">
                <div className="holo-header">
                  <span className="holo-dot" />
                  <span className="holo-dot" style={{ background: 'var(--purple)' }} />
                  <span className="holo-dot" style={{ background: 'var(--pink)' }} />
                  <span className="holo-title">PROFILE.EXE</span>
                </div>
                <div className="holo-body">
                  <h3 className="about-name">Cosmic Developer</h3>
                  <p className="about-bio">
                    I'm an <strong>MCA student</strong> and passionate frontend developer
                    who loves building immersive digital experiences. My journey started
                    with simple HTML pages and evolved into crafting complex React applications
                    with stunning visual designs.
                  </p>
                  <p className="about-bio" style={{ marginTop: '12px' }}>
                    When I'm not coding, I'm exploring the universe — both the literal one
                    and the endless cosmos of technology.
                  </p>
                  <div className="about-tags">
                    {['Frontend Dev', 'MCA Student', 'React.js', 'UI/UX'].map(t => (
                      <span key={t} className="tag-badge">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Stats panel */}
            <FadeIn delay={0.2} direction="right">
              <div className="glass-panel holo-panel">
                <div className="holo-header">
                  <span className="holo-dot" />
                  <span className="holo-title">STATS.JSON</span>
                </div>
                <div className="stats-grid">
                  {[
                    { icon: '⚡', val: '15+', label: 'Projects Built' },
                    { icon: '🌐', val: '5+',  label: 'Live Websites' },
                    { icon: '☕', val: '∞',    label: 'Cups of Tea' },
                    { icon: '🎯', val: '100%', label: 'Dedication' },
                  ].map(({ icon, val, label }) => (
                    <div key={label} className="stat-card">
                      <span className="stat-icon">{icon}</span>
                      <span className="stat-num">{val}</span>
                      <span className="stat-lbl">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* ── Timeline ── */}
        <FadeIn delay={0.1}>
          <h3 className="timeline-heading">
            <span className="section-eyebrow" style={{ justifyContent: 'flex-start', marginBottom: 0 }}>
              MISSION LOG
            </span>
            Timeline
          </h3>
        </FadeIn>
        <div className="timeline">
          <div className="timeline-line" />
          {timelineItems.map((item, i) => (
            <FadeIn key={i} delay={i * 0.15} direction={i % 2 === 0 ? 'left' : 'right'}>
              <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-connector">
                  <div className="tl-dot">
                    <span>{item.icon}</span>
                  </div>
                </div>
                <div className="glass-panel tl-card">
                  <span className="tl-year">{item.year}</span>
                  <h4 className="tl-title">{item.title}</h4>
                  <p className="tl-org">{item.org}</p>
                  <p className="tl-desc">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
