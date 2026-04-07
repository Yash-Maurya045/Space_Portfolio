import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import './Footer.css'

const Footer = () => (
  <footer className="space-footer">
    <div className="footer-inner container-space">
      {/* Divider line */}
      <div className="footer-line" />

      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="fb-logo">
            <svg viewBox="0 0 30 40" fill="none" width="22">
              <path d="M15 2L24 28L15 23L6 28Z" fill="var(--cyan)"/>
              <path d="M6 28L1 36L8 32Z" fill="var(--purple)"/>
              <path d="M24 28L29 36L22 32Z" fill="var(--purple)"/>
              <circle cx="15" cy="16" r="4" fill="var(--bg-void)" stroke="var(--cyan)" strokeWidth="1"/>
            </svg>
            <span>COSMO.DEV</span>
          </div>
          <p className="fb-tagline">Navigating the cosmos of code</p>
          <p className="fb-copy">
            © {new Date().getFullYear()} All rights reserved.<br />
            Built with React, Framer Motion & ❤
          </p>
        </div>

        {/* Nav */}
        <div className="footer-nav">
          <p className="fn-title">NAVIGATION</p>
          {[
            { path: '/',         label: 'Home Galaxy' },
            { path: '/about',    label: 'About Planet' },
            { path: '/projects', label: 'Projects Galaxy' },
            { path: '/skills',   label: 'Skills Nebula' },
            { path: '/contact',  label: 'Contact Station' },
          ].map(({ path, label }) => (
            <NavLink key={path} to={path} className="fn-link">
              {label}
            </NavLink>
          ))}
        </div>

        {/* Tech */}
        <div className="footer-tech">
          <p className="fn-title">BUILT WITH</p>
          <div className="tech-list">
            {['React', 'Vite', 'Framer Motion', 'React Router', 'Bootstrap', 'CSS3'].map(t => (
              <span key={t} className="tag-badge">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span className="fb-status">
          <span className="fb-status-dot" />
          ALL SYSTEMS OPERATIONAL
        </span>
        <span className="fb-coords">
          {/* Easter egg hint */}
          <span className="fb-hint">✦ 
            <span className="hint-text"> Find the hidden star on the home page</span>
          </span>
        </span>
      </div>
    </div>
  </footer>
)

export default Footer
