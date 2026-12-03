import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { techStack } from '../../data/techStack'
import * as Icons from 'lucide-react'

const CATEGORIES = ['All', 'Backend', 'Frontend', 'Tools']

/* ── Animated skill bar ── */
function SkillBar({ tech, delay = 0, isVisible }) {
  const IconComponent = Icons[tech.icon] || Icons.Code

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-center gap-4 py-3.5 border-b border-[#10201B]/[0.10] last:border-0"
    >
      {/* Icon + Name */}
      <div className="flex items-center gap-3 w-36 shrink-0">
        <div className="w-7 h-7 rounded-md bg-[#DDE3DF] border border-[#10201B]/[0.10] flex items-center justify-center shrink-0 group-hover:border-[#047857]/20 transition-colors duration-300">
          <IconComponent className="w-3.5 h-3.5 text-[#5B6470] group-hover:text-[#047857] transition-colors duration-300" />
        </div>
        <span className="font-display font-600 text-[#4B5563] text-sm group-hover:text-[#10201B] transition-colors duration-200 truncate">
          {tech.name}
        </span>
      </div>

      {/* Progress bar */}
      <div className="flex-1 skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${tech.proficiency}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Percentage */}
      <div className="w-10 text-right">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: delay + 0.8 }}
          className="font-mono text-[11px] text-[#6B7280] group-hover:text-[#047857] transition-colors duration-300"
        >
          {tech.proficiency}%
        </motion.span>
      </div>
    </motion.div>
  )
}

/* ── Category label row ── */
function CategoryHeader({ label }) {
  const iconMap = {
    Backend:  'Server',
    Frontend: 'Monitor',
    Tools:    'Wrench',
  }
  const IconComp = Icons[iconMap[label]] || Icons.Layers

  return (
    <div className="flex items-center gap-3 mb-1 mt-2">
      <IconComp className="w-3.5 h-3.5 text-[#047857]" />
      <span className="font-mono text-[10px] text-[#047857] uppercase tracking-[0.15em]">{label}</span>
      <div className="flex-1 h-px bg-[#10201B]/[0.06]" />
    </div>
  )
}

export default function TechStack() {
  const [activeFilter, setActiveFilter] = useState('All')
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })
  const barRef = useRef(null)
  const barsVisible = useInView(barRef, { once: true, margin: '-100px' })

  const filtered = activeFilter === 'All'
    ? techStack
    : techStack.filter(t => t.category === activeFilter)

  const categories = [...new Set(filtered.map(t => t.category))]

  return (
    <section id="techstack" className="section-padding relative">
      <div className="section-container">

        {/* ── Section Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-label mb-4">Tech Stack</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-800 text-[#10201B] leading-[1.05] tracking-tight">
            Tools &<br />
            <span style={{ WebkitTextStroke: '1px #4B5563', color: 'transparent' }}>
              Technologies //
            </span>
          </h2>
        </motion.div>

        {/* ── Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-1 mb-12 border-b border-[#10201B]/[0.10] pb-4"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* ── Layout: Left skills + Right info ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">

          {/* ── Skill Bars ── */}
          <div ref={barRef}>
            {activeFilter === 'All' ? (
              // Grouped by category
              categories.map(cat => {
                const catTechs = filtered.filter(t => t.category === cat)
                return (
                  <div key={cat} className="mb-8">
                    <CategoryHeader label={cat} />
                    <div>
                      {catTechs.map((tech, i) => (
                        <SkillBar
                          key={tech.name}
                          tech={tech}
                          delay={i * 0.07}
                          isVisible={barsVisible}
                        />
                      ))}
                    </div>
                  </div>
                )
              })
            ) : (
              <div>
                {filtered.map((tech, i) => (
                  <SkillBar
                    key={tech.name}
                    tech={tech}
                    delay={i * 0.07}
                    isVisible={barsVisible}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── Right Info Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {/* Primary stack card */}
            <div className="bento-card p-5">
              <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest mb-4 block">
                // primary stack
              </span>
              <div className="space-y-2">
                {['Laravel', 'React.js', 'MySQL', 'Tailwind CSS'].map(name => {
                  const t = techStack.find(x => x.name === name)
                  return t ? (
                    <div key={name} className="flex items-center justify-between">
                      <span className="text-[#4B5563] text-sm">{name}</span>
                      <div className="flex items-center gap-1.5">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < Math.round(t.proficiency / 20)
                                ? 'bg-[#047857]'
                                : 'bg-[#DDE3DF]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ) : null
                })}
              </div>
            </div>

            {/* Learning card */}
            <div className="bento-card p-5">
              <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest mb-3 block">
                // approach
              </span>
              <p className="text-[#5B6470] text-sm leading-relaxed">
                I build full-stack systems end-to-end — from schema design to deployment. Strong preference for clean architecture and maintainable code over cleverness.
              </p>
            </div>

            {/* Stats */}
            <div className="bento-card p-5 flex items-center justify-between">
              <div className="text-center">
                <p className="font-display font-800 text-[#10201B] text-2xl">{techStack.length}</p>
                <p className="font-mono text-[9px] text-[#5B6470] uppercase tracking-widest mt-1">Tools</p>
              </div>
              <div className="w-px h-8 bg-[#10201B]/[0.10]" />
              <div className="text-center">
                <p className="font-display font-800 text-[#10201B] text-2xl">3</p>
                <p className="font-mono text-[9px] text-[#5B6470] uppercase tracking-widest mt-1">Domains</p>
              </div>
              <div className="w-px h-8 bg-[#10201B]/[0.10]" />
              <div className="text-center">
                <p className="font-display font-800 text-[#047857] text-2xl">90%</p>
                <p className="font-mono text-[9px] text-[#5B6470] uppercase tracking-widest mt-1">Laravel</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
