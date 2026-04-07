# 🚀 Space Portfolio — Cosmo.Dev

> A cinematic, space-themed developer portfolio that feels like a real interstellar journey.
> Built with React (Vite) + Framer Motion + custom Canvas animations.

---

## ⚡ Quick Start

```bash
# 1. Unzip the project
unzip space-portfolio.zip && cd space-portfolio

# 2. Install dependencies (requires Node.js 18+)
npm install

# 3. Launch dev server
npm run dev
# → Open http://localhost:5173
```

### Build for Production
```bash
npm run build   # outputs to /dist
npm run preview # preview the build
```

---

## 🗂 Project Structure

```
space-portfolio/
├── index.html                  ← Root HTML (Google Fonts, Bootstrap CDN)
├── vite.config.js              ← Vite configuration
├── package.json                ← Dependencies
└── src/
    ├── main.jsx                ← React root entry point
    ├── App.jsx                 ← Router, layout, loading orchestration
    ├── index.css               ← Global base styles + utility classes
    │
    ├── styles/
    │   ├── variables.css       ← All CSS custom properties (design tokens)
    │   └── animations.css      ← 15+ reusable keyframe animations
    │
    ├── context/
    │   └── ThemeContext.jsx    ← Space ↔ Cyber theme toggle state
    │
    ├── components/
    │   ├── StarField.jsx       ← Canvas starfield (stars + shooting stars)
    │   ├── Cursor.jsx/.css     ← Custom glow cursor with lag ring
    │   ├── LoadingScreen.jsx   ← Warp-speed intro animation
    │   ├── Navbar.jsx/.css     ← Glassmorphic nav + scroll rocket progress
    │   ├── Footer.jsx/.css     ← Space-themed footer with easter egg hint
    │   └── PageTransition.jsx  ← Framer Motion blur+scale page transitions
    │
    └── pages/
        ├── Home.jsx/.css       ← Landing: parallax, spaceship SVG, typewriter
        ├── About.jsx/.css      ← CSS 3D rotating planet + holographic panels
        ├── Projects.jsx/.css   ← Planet-card galaxy + detail modals
        ├── Skills.jsx/.css     ← SVG constellation map + animated skill bars
        ├── Contact.jsx/.css    ← Glassmorphic form + rocket-launch submit
        └── Secret.jsx/.css     ← Easter egg: particle explosion reveal
```

---

## 🌌 Pages & Features

### 1. 🏠 Home Galaxy (`/`)
- **Parallax nebula blobs** — 3 animated CSS radial gradients drifting in the background
- **Animated SVG spaceship** — custom SVG with exhaust flames, wing lights, cockpit window
- **Typewriter effect** — cycles through developer roles at configurable speed
- **Orbit rings** — 2 rotating rings with glowing dots orbiting the ship
- **Tech orbit tags** — floating labels positioned using trigonometry around the ship
- **Floating background planets** — 4 planets that navigate to their respective pages on click
- **Hero stats** — animated counters for Projects, Years, Technologies
- **Easter egg star** — faint star top-right; click 5× → Secret page

### 2. 🪐 About Planet (`/about`)
- **CSS 3D planet** — multi-layer radial gradient sphere with craters, surface bands, atmosphere ring, orbiting moon
- **Scroll-driven scale** — `useScroll` hook makes planet zoom in as user scrolls
- **Holographic panels** — glassmorphic info cards styled like terminal windows
- **Skill orbit badges** — 6 tech badges positioned around the planet using trigonometry
- **Timeline** — alternating left/right layout with animated connector dots

### 3. ✨ Projects Galaxy (`/projects`)
- **6 project planets** — each a unique planet with icon, glow, orbit ring, and status badge
- **Staggered entrance** — Framer Motion stagger children on scroll entry
- **Detail modals** — click any planet → animated modal with tech stack + links
- **Planet glow on hover** — box-shadow transitions with color matching each project

### 4. 🌠 Skills Nebula (`/skills`)
- **SVG constellation map** — 18 skill nodes connected by 23 glowing edges
- **Animated line drawing** — edges draw themselves using `pathLength` animation
- **Hover skill spotlight** — hover a node → highlights connected edges + shows level %
- **Floating tech icons** — 8 animated tech icons with color-matched glows
- **3 category cards** — Frontend / Backend / Tools with animated progress bars

### 5. 📡 Contact Space Station (`/contact`)
- **Space station SVG** — floating illustration with solar panels and blinking antenna
- **Glassmorphic form** — focused state animations, real validation, error states
- **Rocket launch submit** — animated rocket emoji + launching state
- **Social orbit buttons** — 4 social links with per-color glow on hover
- **Success state** — animated confirmation after "sending"

### 6. 🌌 Secret / Easter Egg (`/secret`)
- **Particle explosion** — 40 colored particles burst from center on mount
- **Galaxy vortex** — 3 concentric rotating rings with glow cores
- **Achievement badges** — 3 unlocked achievements displayed in glass cards
- **Intercepted message** — terminal-style message in monospace font
- **Access:** Click the faint gold ✦ star (top-right of Home page) 5 times

---

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `--cyan` | `#00f5ff` | Primary accent, glow, links |
| `--purple` | `#7b2fff` | Secondary accent, wings, purple planets |
| `--pink` | `#ff2d6e` | Danger, error, accent |
| `--gold` | `#ffd700` | Easter egg, special highlights |
| `--bg-void` | `#020408` | Page background |
| `--bg-panel` | `rgba(5,18,40,0.75)` | Glass panels |

### Typography
| Font | Usage |
|---|---|
| **Orbitron** | Headings, nav, buttons — futuristic display |
| **Rajdhani** | Body text — semi-condensed, readable |
| **Share Tech Mono** | Code, labels, metadata — monospaced |

### Animations Available
```css
.animate-float       /* Gentle up/down float */
.animate-float-slow  /* Slower float */
.animate-glow        /* Pulsing box-shadow glow */
.animate-glow-text   /* Pulsing text-shadow glow */
.animate-spin-slow   /* 20s full rotation */
.animate-shimmer     /* Shimmer sweep effect */
```

---

## 🎛 Configuration

### Customize Your Info — Quick Reference

**Your name/title** → `src/pages/Home.jsx`
```jsx
const roles = ['MCA Student', 'Frontend Developer', ...]  // ← edit roles
// Hero stats:
{ val: '15+', label: 'Projects' },  // ← edit numbers
```

**About content** → `src/pages/About.jsx`
```jsx
const timelineItems = [...]  // ← edit education/work history
// bio text in <p className="about-bio"> tags
```

**Projects** → `src/pages/Projects.jsx`
```jsx
const projects = [
  { name: 'YourProject', tagline: '...', tech: [...], github: 'https://...', live: 'https://...' }
]
```

**Skills** → `src/pages/Skills.jsx`
```jsx
const skillCategories = [...]  // ← edit skill names + levels (0–100)
const constellationNodes = [...]  // ← reposition nodes if adding skills
```

**Contact info** → `src/pages/Contact.jsx`
```jsx
{ icon: '📡', label: 'Frequency', val: 'your@email.com' },
{ icon: '🌍', label: 'Base',      val: 'Your City, Country' },
```

**Social links** → `src/pages/Contact.jsx`
```jsx
const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/yourname', ... },
]
```

### Theme Toggle
The Space ↔ Cyber toggle is in the navbar. To add more themes, extend `ThemeContext.jsx` and add CSS variable overrides in `src/styles/variables.css` under a new `[data-theme="..."]` selector.

### StarField Options
```jsx
<StarField 
  count={260}          // Number of stars
  speed={0.2}          // Drift speed
  shootingStars={true} // Enable shooting stars
/>
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2 | UI framework |
| `react-dom` | ^18.2 | DOM renderer |
| `react-router-dom` | ^6.22 | Client-side routing |
| `framer-motion` | ^11.0 | Page transitions, scroll animations, hover effects |
| `vite` | ^5.1 | Build tool + dev server |
| `@vitejs/plugin-react` | ^4.2 | Vite React plugin |

**External (loaded via CDN, no install needed):**
- Bootstrap 5.3 — grid layout utilities
- Google Fonts — Orbitron, Rajdhani, Share Tech Mono

---

## 🔧 Potential Enhancements

- [ ] **GSAP ScrollTrigger** — pinned scroll sections for planet landing sequences
- [ ] **Three.js** — replace CSS planet with a real WebGL sphere with textures
- [ ] **EmailJS** — wire the contact form to actually send emails
- [ ] **Sound effects** — Web Audio API for thruster sounds on navigation
- [ ] **Mouse parallax** — `mousemove` event to shift nebula layers
- [ ] **Skill graph physics** — D3-force to make constellation nodes repel each other
- [ ] **Dark/light persistence** — `localStorage` to remember theme preference
- [ ] **Deploy to Vercel** — `vercel deploy` after `npm run build`

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
npm run build
vercel deploy dist/
```

Or connect your GitHub repo to vercel.com for automatic deployments.

---

*Built with 5,440 lines of code across 28 files. 🌌*
