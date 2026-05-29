import { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import { GithubIcon } from '../ui/BrandIcons'
import { projects } from '../../data/projects'

const FILTERS = ['All', 'Enterprise Application', 'Web Application', 'Company Profile']

/* ── Project gradient per category ── */
const GRADIENTS = {
  'Enterprise Application': 'linear-gradient(135deg, #0D1117 0%, #1a0a2e 100%)',
  'Web Application':        'linear-gradient(135deg, #0A1628 0%, #0a2818 100%)',
  'Company Profile':        'linear-gradient(135deg, #1A0A0A 0%, #1A1208 100%)',
}

const ACCENT_COLORS = {
  'Enterprise Application': '#A78BFA',
  'Web Application':        '#34D399',
  'Company Profile':        '#FBBF24',
}

/* ── Metrics extracted from impact ── */
const PROJECT_METRICS = {
  '1': ['8+ Phases Automated', 'Real-time Sync'],
  '2': ['Full CMS Built', 'Dynamic Admin Panel'],
  '3': ['Letter Templates Auto-gen', 'Keuangan Transparan'],
  '4': ['Weekly Schedule PDF Export', 'Realtime Finance Tracking'],
  '5': ['24/7 Auto Voucher Sales', 'iPaymu Integration'],
  '6': ['Queue Auto-generation', 'Employee Commission Algo'],
}

/* ── Case Study Modal ── */
function Modal({ project, onClose }) {
  if (!project) return null
  const accent = ACCENT_COLORS[project.category] || '#00D9A8'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal Container with layoutId shared transition */}
      <motion.div
        layoutId={`card-container-${project.id}`}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        onClick={e => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl bg-[#111111] border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl my-8"
      >
        {/* Accent top bar */}
        <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

        {/* Header */}
        <div className="px-7 py-6 flex items-start justify-between gap-4 border-b border-white/[0.04]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <motion.span 
                layoutId={`card-category-${project.id}`}
                transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                className="mono-badge" 
                style={{ color: accent, borderColor: `${accent}30`, backgroundColor: `${accent}10` }}
              >
                {project.category}
              </motion.span>
              <motion.span 
                layoutId={`card-year-${project.id}`}
                transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                className="mono-badge"
              >
                {project.year}
              </motion.span>
            </div>
            <motion.h2 
              layoutId={`card-title-${project.id}`}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              className="font-display font-700 text-white text-xl"
            >
              {project.title}
            </motion.h2>
            {project.subtitle && (
              <p className="text-[#52525B] text-sm mt-0.5 font-mono">{project.subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#52525B] hover:text-white hover:bg-white/[0.06] transition-all shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-7 py-6 space-y-6">
          <p className="text-[#A1A1AA] text-sm leading-relaxed">{project.shortDesc}</p>

          {/* Problem / Solution / Impact blocks */}
          {[
            { key: 'problem',  label: '// the problem',  color: '#FBBF24' },
            { key: 'solution', label: '// the solution', color: '#00D9A8' },
            { key: 'impact',   label: '// the impact',   color: '#A78BFA' },
          ].map(({ key, label, color }) => project[key] && (
            <div key={key}>
              <span className="font-mono text-[10px] uppercase tracking-widest mb-2 block" style={{ color }}>
                {label}
              </span>
              <p className="text-[#A1A1AA] text-sm leading-relaxed border-l-2 pl-4 py-1"
                style={{ borderColor: `${color}30` }}>
                {project[key]}
              </p>
            </div>
          ))}

          {/* Tech pills */}
          <div>
            <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest mb-3 block">
              // tech stack
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="mono-badge">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-7 py-5 border-t border-white/[0.04] flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.08] text-[#A1A1AA] text-sm hover:text-white hover:bg-white/[0.03] transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              View Source
              <ExternalLink className="w-3 h-3 text-[#3F3F46]" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00D9A8] text-[#0A0A0A] text-sm font-600 hover:bg-[#00F0BC] transition-all"
            >
              Live Demo
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Individual Project Card ── */
function ProjectCard({ project, index, onClick, featured = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const accent = ACCENT_COLORS[project.category] || '#00D9A8'
  const metrics = PROJECT_METRICS[project.id] || []

  // 3D Parallax Tilt & Specular Reflection State
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [mouseX, setMouseX] = useState(50)
  const [mouseY, setMouseY] = useState(50)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Percentage coordinates for specular radial-gradient reflection
    const xPct = (x / width) * 100
    const yPct = (y / height) * 100
    setMouseX(xPct)
    setMouseY(yPct)

    // Calculate rotation: max 9 degrees tilt
    const rotX = ((y / height) - 0.5) * -9
    const rotY = ((x / width) - 0.5) * 9
    setRotateX(rotX)
    setRotateY(rotY)
  }

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => {
    setIsHovered(false)
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`${featured ? 'col-span-full' : ''} preserve-3d`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        layoutId={`card-container-${project.id}`}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        onClick={onClick}
        className="project-card h-full cursor-pointer group preserve-3d backface-hidden"
        style={{
          transform: isHovered 
            ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)` 
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Card top: gradient header */}
        <motion.div
          layoutId={`card-header-${project.id}`}
          className="relative overflow-hidden preserve-3d"
          style={{
            background: GRADIENTS[project.category] || '#111111',
            minHeight: featured ? '200px' : '140px',
          }}
        >
          {/* Dot pattern shifted slightly in opposite direction of tilt for parallax depth */}
          <div 
            className="absolute inset-0 dot-grid opacity-30" 
            style={{
              transform: isHovered ? `translate3d(${-rotateY * 0.4}px, ${-rotateX * 0.4}px, 8px)` : 'none',
              transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          />

          {/* Glowing specular light reflection */}
          <div 
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(255, 255, 255, 0.08), transparent 60%)`
            }}
          />

          {/* Year badge floating in Z-depth */}
          <motion.div 
            layoutId={`card-year-container-${project.id}`}
            className="absolute top-4 left-4 z-20"
            style={{
              transform: isHovered ? 'translate3d(0, 0, 15px)' : 'none',
              transition: isHovered ? 'none' : 'transform 0.5s'
            }}
          >
            <motion.span 
              layoutId={`card-year-${project.id}`}
              className="mono-badge"
            >
              {project.year}
            </motion.span>
          </motion.div>

          {/* Featured tag floating in Z-depth */}
          {featured && (
            <div 
              className="absolute top-4 right-4 z-20"
              style={{
                transform: isHovered ? 'translate3d(0, 0, 15px)' : 'none',
                transition: isHovered ? 'none' : 'transform 0.5s'
              }}
            >
              <span className="mono-badge-accent">Featured</span>
            </div>
          )}

          {/* Large project number floating in deep Z-space (opposite parallax) */}
          <div
            className="absolute right-6 bottom-2 font-display font-800 text-[4rem] leading-none select-none pointer-events-none z-0"
            style={{ 
              color: `${accent}08`,
              transform: isHovered ? `translate3d(${-rotateY * 0.6}px, ${rotateX * 0.6}px, -12px)` : 'none',
              transition: isHovered ? 'none' : 'transform 0.5s'
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </div>

          {/* Hover reveal: "View Case Study" */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/35 backdrop-blur-[2px] z-10">
            <div
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-display font-600 border transition-all duration-200"
              style={{
                color: accent,
                borderColor: `${accent}30`,
                backgroundColor: `${accent}10`,
                transform: isHovered ? 'translate3d(0, 0, 18px)' : 'none',
                transition: isHovered ? 'none' : 'transform 0.5s'
              }}
            >
              View Case Study
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Card body */}
        <div className={`p-5 ${featured ? 'md:p-6' : ''} preserve-3d`}>
          <div className="flex items-start justify-between gap-3 mb-2 z-20 relative">
            <div>
              <motion.div 
                layoutId={`card-category-container-${project.id}`}
                className="flex items-center gap-2 mb-1.5"
              >
                <motion.span
                  layoutId={`card-category-${project.id}`}
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: accent }}
                >
                  {project.category}
                </motion.span>
              </motion.div>
              
              <motion.h3 
                layoutId={`card-title-${project.id}`}
                className="font-display font-700 text-white text-base leading-tight group-hover:text-[#00D9A8] transition-colors duration-200"
              >
                {project.title}
              </motion.h3>
              {project.subtitle && (
                <p className="font-mono text-[11px] text-[#52525B] mt-0.5">{project.subtitle}</p>
              )}
            </div>
          </div>

          <p className="text-[#52525B] text-sm leading-relaxed mb-4 line-clamp-2">
            {project.shortDesc}
          </p>

          {/* Metrics */}
          {metrics.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {metrics.map(m => (
                <span key={m} className="flex items-center gap-1.5 font-mono text-[10px] text-[#3F3F46]">
                  <span style={{ color: accent }}>↑</span>
                  {m}
                </span>
              ))}
            </div>
          )}

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map(t => (
              <span key={t} className="mono-badge">{t}</span>
            ))}
            {project.tech.length > 4 && (
              <span className="mono-badge">+{project.tech.length - 4}</span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Main Projects Section ── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  // Handle hashchange and initial hash for browser back/forward and deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith('#project-')) {
        const id = hash.replace('#project-', '')
        const found = projects.find(p => p.id === id)
        if (found) {
          setSelectedProject(found)
        } else {
          setSelectedProject(null)
        }
      } else {
        setSelectedProject(null)
      }
    }

    // Escape key handler
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseProject()
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('keydown', handleKeyDown)
    
    // Call on mount to check if page is loaded with a project hash
    handleHashChange()

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleSelectProject = (project) => {
    if (project) {
      window.location.hash = `#project-${project.id}`
    }
  }

  const handleCloseProject = () => {
    if (window.location.hash.startsWith('#project-')) {
      // Clear hash using pushState to avoid jump, and trigger modal close
      window.history.pushState('', document.title, window.location.pathname + window.location.search)
      setSelectedProject(null)
    } else {
      setSelectedProject(null)
    }
  }

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">

        {/* ── Section Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-label mb-4">Case Studies</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-800 text-white leading-[1.05] tracking-tight">
              Featured<br />
              <span style={{ WebkitTextStroke: '1px #A1A1AA', color: 'transparent' }}>
                Projects //
              </span>
            </h2>
            <p className="text-[#52525B] text-sm max-w-xs leading-relaxed">
              Deep dives into the problems I've solved and the systems I've built.
            </p>
          </div>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap items-center gap-1 mb-10 border-b border-white/[0.04] pb-4"
        >
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
            >
              {f === 'All' ? 'all' : f.toLowerCase()}
            </button>
          ))}
        </motion.div>

        {/* ── Project Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              featured={i === 0 && activeFilter === 'All'}
              onClick={() => handleSelectProject(project)}
            />
          ))}
        </div>

      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <Modal
            project={selectedProject}
            onClose={handleCloseProject}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
