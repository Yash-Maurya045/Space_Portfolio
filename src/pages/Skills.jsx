import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Skills.css'

/* ─── Data ─── */
const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#00f5ff',
    icon: '◈',
    skills: [
      { name: 'React.js',    level: 90 },
      { name: 'JavaScript',  level: 88 },
      { name: 'HTML5',       level: 95 },
      { name: 'CSS3/SASS',   level: 87 },
      { name: 'Next.js',     level: 78 },
      { name: 'TypeScript',  level: 72 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: '#7b2fff',
    icon: '◉',
    skills: [
      { name: 'Node.js',     level: 80 },
      { name: 'Express.js',  level: 78 },
      { name: 'Python',      level: 72 },
      { name: 'REST APIs',   level: 85 },
      { name: 'MongoDB',     level: 75 },
      { name: 'PostgreSQL',  level: 68 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Design',
    color: '#ff2d6e',
    icon: '◆',
    skills: [
      { name: 'Git/GitHub',  level: 88 },
      { name: 'Figma',       level: 80 },
      { name: 'Bootstrap',   level: 90 },
      { name: 'Webpack',     level: 65 },
      { name: 'Docker',      level: 60 },
      { name: 'AWS',         level: 55 },
    ],
  },
]

// Constellation layout positions (relative %)
const constellationNodes = [
  { id: 'React.js',    x: 30, y: 20, size: 22 },
  { id: 'JavaScript',  x: 52, y: 12, size: 20 },
  { id: 'HTML5',       x: 18, y: 40, size: 18 },
  { id: 'CSS3/SASS',   x: 42, y: 35, size: 17 },
  { id: 'Next.js',     x: 65, y: 28, size: 16 },
  { id: 'TypeScript',  x: 78, y: 15, size: 15 },
  { id: 'Node.js',     x: 58, y: 52, size: 19 },
  { id: 'Python',      x: 35, y: 62, size: 16 },
  { id: 'MongoDB',     x: 75, y: 48, size: 15 },
  { id: 'PostgreSQL',  x: 85, y: 65, size: 14 },
  { id: 'Git/GitHub',  x: 20, y: 75, size: 18 },
  { id: 'Figma',       x: 48, y: 78, size: 16 },
  { id: 'Bootstrap',   x: 62, y: 72, size: 15 },
  { id: 'Docker',      x: 15, y: 55, size: 14 },
  { id: 'AWS',         x: 8,  y: 30, size: 13 },
  { id: 'Express.js',  x: 70, y: 38, size: 15 },
  { id: 'REST APIs',   x: 40, y: 50, size: 17 },
  { id: 'Webpack',     x: 25, y: 88, size: 12 },
]

const edges = [
  ['React.js','JavaScript'],['React.js','HTML5'],['React.js','CSS3/SASS'],
  ['React.js','Next.js'],['JavaScript','TypeScript'],['JavaScript','Node.js'],
  ['JavaScript','CSS3/SASS'],['Next.js','TypeScript'],['Node.js','Express.js'],
  ['Node.js','MongoDB'],['Node.js','REST APIs'],['Python','MongoDB'],
  ['MongoDB','PostgreSQL'],['Git/GitHub','Docker'],['Git/GitHub','AWS'],
  ['Figma','Bootstrap'],['Bootstrap','CSS3/SASS'],['REST APIs','Express.js'],
  ['REST APIs','PostgreSQL'],['HTML5','CSS3/SASS'],['Docker','AWS'],
  ['Webpack','JavaScript'],['Git/GitHub','Webpack'],
]

// Skill level color
const levelColor = level =>
  level >= 85 ? '#00f5ff'
  : level >= 70 ? '#7b2fff'
  : '#ff2d6e'

/* ─── ConstellationMap ─── */
const ConstellationMap = () => {
  const svgRef = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [drawn, setDrawn]     = useState(false)
  const inView = useInView(svgRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (inView) setTimeout(() => setDrawn(true), 300)
  }, [inView])

  // Find skill level from categories
  const getLevel = name => {
    for (const cat of skillCategories) {
      const s = cat.skills.find(sk => sk.name === name)
      if (s) return s.level
    }
    return 70
  }
  const getColor = name => {
    for (const cat of skillCategories) {
      if (cat.skills.find(sk => sk.name === name)) return cat.color
    }
    return '#00f5ff'
  }

  return (
    <div className="constellation-wrap" ref={svgRef}>
      <svg className="constellation-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          {constellationNodes.map(n => (
            <radialGradient key={n.id} id={`ng-${n.id.replace(/[^a-z]/gi,'')}`} cx="40%" cy="35%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
              <stop offset="100%" stopColor={getColor(n.id)} stopOpacity="0.9" />
            </radialGradient>
          ))}
          <filter id="node-glow">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Edges */}
        {edges.map(([a, b], i) => {
          const na = constellationNodes.find(n => n.id === a)
          const nb = constellationNodes.find(n => n.id === b)
          if (!na || !nb) return null
          const isHighlighted = hovered === a || hovered === b
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke={isHighlighted ? getColor(a) : 'rgba(0,245,255,0.15)'}
              strokeWidth={isHighlighted ? 0.3 : 0.15}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={drawn ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: i * 0.04 }}
            />
          )
        })}

        {/* Nodes */}
        {constellationNodes.map(node => {
          const lv    = getLevel(node.id)
          const color = getColor(node.id)
          const r     = (node.size / 100) * 3.5
          const isHov = hovered === node.id
          return (
            <g
              key={node.id}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Glow */}
              <motion.circle
                cx={node.x} cy={node.y} r={r * 2.5}
                fill={color}
                opacity={isHov ? 0.15 : 0.04}
                animate={{ opacity: [0.04, 0.1, 0.04] }}
                transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2 }}
              />
              {/* Node */}
              <motion.circle
                cx={node.x} cy={node.y} r={r}
                fill={`url(#ng-${node.id.replace(/[^a-z]/gi,'')})`}
                stroke={color}
                strokeWidth={isHov ? 0.4 : 0.2}
                initial={{ scale: 0, opacity: 0 }}
                animate={drawn
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0, opacity: 0 }
                }
                transition={{ duration: 0.5, delay: 0.8 + Math.random() * 0.5 }}
                filter="url(#node-glow)"
              />
              {/* Label (show on hover or always for larger) */}
              {(isHov || node.size > 19) && (
                <text
                  x={node.x}
                  y={node.y + r + 2.2}
                  textAnchor="middle"
                  fontSize="2"
                  fill={isHov ? color : 'rgba(232,244,255,0.5)'}
                  fontFamily="'Share Tech Mono', monospace"
                >
                  {node.id}
                </text>
              )}
              {/* Level indicator on hover */}
              {isHov && (
                <text
                  x={node.x}
                  y={node.y - r - 1.5}
                  textAnchor="middle"
                  fontSize="2.2"
                  fill={color}
                  fontFamily="'Orbitron', sans-serif"
                  fontWeight="bold"
                >
                  {lv}%
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Hovered skill detail */}
      <AnimatedTooltip skill={hovered} getLevel={getLevel} getColor={getColor} />
    </div>
  )
}

const AnimatedTooltip = ({ skill, getLevel, getColor }) => {
  if (!skill) return null
  const level = getLevel(skill)
  const color = getColor(skill)
  return (
    <motion.div
      className="const-tooltip"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      style={{ borderColor: color + '60' }}
    >
      <span className="ct-name" style={{ color }}>{skill}</span>
      <div className="ct-bar-track">
        <motion.div
          className="ct-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.5 }}
          style={{ background: color, boxShadow: `0 0 8px ${color}80` }}
        />
      </div>
      <span className="ct-level">{level}%</span>
    </motion.div>
  )
}

/* ─── Skill Bar Cards ─── */
const SkillCategoryCard = ({ category, index }) => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="glass-panel skill-cat-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div className="scc-header">
        <span className="scc-icon" style={{ color: category.color }}>{category.icon}</span>
        <h3 className="scc-title" style={{ color: category.color }}>{category.label}</h3>
        <div className="scc-header-line" style={{ background: category.color }} />
      </div>

      {/* Skills */}
      <div className="scc-skills">
        {category.skills.map((skill, i) => (
          <div key={skill.name} className="skill-row">
            <div className="skill-row-top">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-pct" style={{ color: category.color }}>{skill.level}%</span>
            </div>
            <div className="skill-bar-track">
              <motion.div
                className="skill-bar-fill"
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 0.8, delay: index * 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: `linear-gradient(90deg, ${category.color}88, ${category.color})`,
                  boxShadow: `0 0 8px ${category.color}50`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* ─── Tech Icons ─── */
const techIcons = [
  { name: 'React',     emoji: '⚛', color: '#61dafb' },
  { name: 'JS',        emoji: '𝑱', color: '#f7df1e' },
  { name: 'Python',    emoji: '🐍', color: '#3776ab' },
  { name: 'Node',      emoji: '⬡', color: '#68a063' },
  { name: 'Git',       emoji: '⌥', color: '#f05032' },
  { name: 'Figma',     emoji: '◈', color: '#f24e1e' },
  { name: 'CSS',       emoji: '✦', color: '#2965f1' },
  { name: 'MongoDB',   emoji: '◉', color: '#47a248' },
]

/* ─── Main Component ─── */
const Skills = () => (
  <div className="skills-page page-wrapper">
    <div className="skills-bg-nebula" />

    <div className="container-space">
      {/* Header */}
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-eyebrow">SKILLS NEBULA</p>
        <h2 className="section-title">My Constellation</h2>
        <p className="skills-subtitle">
          Hover the stars to explore skill levels — connected like a constellation
        </p>
      </motion.div>

      {/* Constellation map */}
      <ConstellationMap />

      {/* Floating tech icons */}
      <div className="tech-float-row">
        {techIcons.map((t, i) => (
          <motion.div
            key={t.name}
            className="tech-float-icon hoverable"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: i * 0.25 }}
            style={{ '--tc': t.color }}
            title={t.name}
          >
            <span>{t.emoji}</span>
            <span className="tfi-label">{t.name}</span>
          </motion.div>
        ))}
      </div>

      {/* Skill category cards */}
      <div className="skill-cards-grid">
        {skillCategories.map((cat, i) => (
          <SkillCategoryCard key={cat.id} category={cat} index={i} />
        ))}
      </div>
    </div>
  </div>
)

export default Skills
