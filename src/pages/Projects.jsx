import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import './Projects.css'

const projects = [
  {
    id: 1,
    name: 'NebulaMart',
    tagline: 'E-Commerce Platform',
    desc: 'A full-stack e-commerce platform with real-time inventory, cart management, and payment gateway integration.',
    longDesc: 'Built with React, Node.js, and MongoDB. Features include real-time stock updates via WebSockets, Stripe payment integration, admin dashboard, and product recommendation engine.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io'],
    color1: '#00f5ff',
    color2: '#0077cc',
    size: 110,
    orbitDuration: 14,
    icon: '🛒',
    github: '#',
    live: '#',
    status: 'Live',
  },
  {
    id: 2,
    name: 'AstroChat',
    tagline: 'Real-Time Messenger',
    desc: 'End-to-end encrypted real-time chat application with rooms, direct messages, and file sharing.',
    longDesc: 'Powered by Socket.io for real-time communication. Features include group rooms, DMs, file uploads (AWS S3), message search, emoji reactions, and mobile PWA support.',
    tech: ['React', 'Socket.io', 'Express', 'PostgreSQL', 'AWS S3'],
    color1: '#7b2fff',
    color2: '#4c1d95',
    size: 90,
    orbitDuration: 18,
    icon: '💬',
    github: '#',
    live: '#',
    status: 'Live',
  },
  {
    id: 3,
    name: 'GalaxyDash',
    tagline: 'Analytics Dashboard',
    desc: 'Interactive analytics dashboard with real-time charts, custom KPIs, and multi-datasource support.',
    longDesc: 'Data visualization platform built with D3.js and Recharts. Integrates with REST APIs, supports custom query builder, automated reports, and role-based access control.',
    tech: ['React', 'D3.js', 'Python', 'FastAPI', 'Redis'],
    color1: '#34d399',
    color2: '#064e3b',
    size: 95,
    orbitDuration: 22,
    icon: '📊',
    github: '#',
    live: '#',
    status: 'Beta',
  },
  {
    id: 4,
    name: 'CosmoAI',
    tagline: 'AI Writing Assistant',
    desc: 'AI-powered content generation tool with multi-language support and tone customization.',
    longDesc: 'Integrates OpenAI GPT API for text generation, summarization, and translation. Includes a rich text editor, version history, collaboration features, and export to multiple formats.',
    tech: ['React', 'OpenAI API', 'Tailwind', 'Supabase', 'Vercel'],
    color1: '#f59e0b',
    color2: '#78350f',
    size: 80,
    orbitDuration: 10,
    icon: '🤖',
    github: '#',
    live: '#',
    status: 'Live',
  },
  {
    id: 5,
    name: 'OrbitBlog',
    tagline: 'Headless CMS Blog',
    desc: 'A blazing-fast headless blog with Markdown support, SEO optimization, and CMS integration.',
    longDesc: 'JAMstack blog with Next.js, Sanity CMS, and Vercel hosting. Features include MDX posts, tag filtering, search, dark mode, newsletter subscription, and 100 Lighthouse score.',
    tech: ['Next.js', 'Sanity CMS', 'SCSS', 'Framer Motion', 'Vercel'],
    color1: '#f87171',
    color2: '#7f1d1d',
    size: 75,
    orbitDuration: 16,
    icon: '📝',
    github: '#',
    live: '#',
    status: 'Live',
  },
  {
    id: 6,
    name: 'QuantumUI',
    tagline: 'Component Library',
    desc: 'A themeable React component library with 50+ accessible, animated components.',
    longDesc: 'Open-source design system inspired by space and futurism. Built with TypeScript, Rollup, and Storybook. Includes dark/light modes, CSS variables theming, WAI-ARIA compliance, and auto-generated docs.',
    tech: ['React', 'TypeScript', 'Storybook', 'Rollup', 'CSS-in-JS'],
    color1: '#a78bfa',
    color2: '#4c1d95',
    size: 85,
    orbitDuration: 20,
    icon: '🧩',
    github: '#',
    live: '#',
    status: 'Open Source',
  },
]

// Planet SVG for project card
const ProjectPlanet = ({ project, onClick, isActive }) => (
  <motion.div
    className={`project-planet-wrap ${isActive ? 'active' : ''}`}
    style={{ '--p-size': `${project.size}px` }}
    whileHover={{ scale: 1.12 }}
    whileTap={{ scale: 0.97 }}
    onClick={() => onClick(project)}
    title={project.name}
  >
    {/* Orbit ring */}
    <div className="pp-orbit" />
    {/* Planet body */}
    <div
      className="pp-body"
      style={{
        background: `radial-gradient(circle at 35% 30%, ${project.color1}, ${project.color2} 70%)`,
        width: project.size,
        height: project.size,
      }}
    >
      <div className="pp-shine" />
      <div className="pp-shadow" />
      <span className="pp-icon">{project.icon}</span>
    </div>
    {/* Hover label */}
    <div className="pp-label">
      <span className="pp-name">{project.name}</span>
      <span className="pp-tag">{project.tagline}</span>
    </div>
    {/* Status badge */}
    <div className={`pp-status status-${project.status.toLowerCase().replace(' ', '-')}`}>
      {project.status}
    </div>
  </motion.div>
)

// Project detail modal
const ProjectModal = ({ project, onClose }) => (
  <motion.div
    className="modal-backdrop"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className="project-modal glass-panel"
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={e => e.stopPropagation()}
    >
      {/* Modal header */}
      <div className="modal-header" style={{
        background: `linear-gradient(135deg, ${project.color2}33, transparent)`
      }}>
        <div className="modal-planet-mini" style={{
          background: `radial-gradient(circle at 35% 30%, ${project.color1}, ${project.color2})`
        }}>
          <span>{project.icon}</span>
        </div>
        <div className="modal-title-group">
          <h2 className="modal-proj-name">{project.name}</h2>
          <p className="modal-proj-tag">{project.tagline}</p>
        </div>
        <button className="modal-close hoverable" onClick={onClose}>✕</button>
      </div>

      {/* Content */}
      <div className="modal-body">
        <p className="modal-desc">{project.longDesc}</p>

        <div className="modal-tech-title">TECH STACK</div>
        <div className="modal-tech-list">
          {project.tech.map(t => (
            <span key={t} className="tag-badge" style={{ borderColor: project.color1 + '60' }}>
              {t}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          <a href={project.github} className="btn-neon hoverable" target="_blank" rel="noreferrer">
            ◈ GITHUB
          </a>
          <a href={project.live} className="btn-launch hoverable" target="_blank" rel="noreferrer"
            style={{ padding: '12px 24px', fontSize: '0.72rem', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: `linear-gradient(135deg, ${project.color1}, ${project.color2})`,
              color: 'white', borderRadius: '4px', fontFamily: 'var(--font-display)',
              fontWeight: 700, letterSpacing: '0.12em' }}
          >
            ◉ LIVE DEMO
          </a>
        </div>
      </div>

      {/* Corner decorators */}
      <div className="modal-corner mc-tl" />
      <div className="modal-corner mc-tr" />
      <div className="modal-corner mc-bl" />
      <div className="modal-corner mc-br" />
    </motion.div>
  </motion.div>
)

const Projects = () => {
  const [selected, setSelected] = useState(null)
  const headerRef = useRef(null)
  const gridRef   = useRef(null)
  const inView    = useInView(gridRef, { once: true, margin: '-60px' })

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <div className="projects-page page-wrapper">
      {/* Background nebulae */}
      <div className="proj-nebula nebula-a" />
      <div className="proj-nebula nebula-b" />

      <div className="container-space">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-eyebrow">PROJECTS GALAXY</p>
          <h2 className="section-title">My Creations</h2>
          <p className="projects-subtitle">
            Each planet is a project — click to explore its universe
          </p>
        </motion.div>

        {/* Galaxy Grid */}
        <motion.div
          ref={gridRef}
          className="galaxy-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="galaxy-cell"
            >
              <ProjectPlanet
                project={project}
                onClick={setSelected}
                isActive={selected?.id === project.id}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="projects-cta-text">
            Want to see more? Check out my GitHub for the full constellation.
          </p>
          <a href="#" className="btn-neon hoverable">
            ◈ ALL REPOSITORIES
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default Projects
