import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experience } from '../../data/experience'

function TimelineCard({ exp, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0

  return (
    <div ref={ref} className={`relative flex items-start gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row mb-12`}>

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full md:w-[calc(50%-2rem)] pl-8 md:pl-0 ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}
      >
        <div className="bento-card p-6 relative group overflow-hidden">
          {/* Accent line */}
          <div className={`absolute top-0 ${isLeft ? 'md:right-0' : 'md:left-0'} left-0 md:w-px w-full h-px md:h-full bg-gradient-to-b from-[#00D9A8]/0 via-[#00D9A8]/20 to-[#00D9A8]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="mono-badge">{exp.period}</span>
                {index === 0 && (
                  <span className="mono-badge-accent flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A8] animate-mint-pulse inline-block" />
                    Current
                  </span>
                )}
              </div>
              <h3 className="font-display font-700 text-white text-lg leading-tight">{exp.role}</h3>
              <p className="font-mono text-[11px] text-[#00D9A8] mt-1">{exp.company}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#52525B] text-sm leading-relaxed mb-4 border-l border-white/[0.06] pl-3 italic">
            {exp.description}
          </p>

          {/* Achievements */}
          <ul className="space-y-2 mb-5">
            {exp.achievements.map((ach, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[#A1A1AA] text-sm leading-snug">
                <span className="font-mono text-[#00D9A8]/50 text-xs mt-0.5 shrink-0">{'>'}</span>
                <span>{ach}</span>
              </li>
            ))}
          </ul>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.04]">
            {exp.technologies.map(tech => (
              <span key={tech} className="mono-badge">{tech}</span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Center dot ── */}
      <div className="absolute left-2 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-4 h-4 mt-6 z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="relative"
        >
          <div className="w-3 h-3 rounded-full border border-[#00D9A8] bg-[#0A0A0A]" />
          {index === 0 && (
            <div className="absolute inset-0 rounded-full bg-[#00D9A8]/20 animate-mint-pulse" />
          )}
        </motion.div>
      </div>

      {/* Empty space for opposite side */}
      <div className="hidden md:block w-[calc(50%-2rem)]" />
    </div>
  )
}

export default function Experience() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  if (!experience || experience.length === 0) return null

  return (
    <section id="experience" className="section-padding relative">
      <div className="section-container">

        {/* ── Section Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-4">Experience</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-800 text-white leading-[1.05] tracking-tight">
            Professional<br />
            <span style={{ WebkitTextStroke: '1px #A1A1AA', color: 'transparent' }}>
              Journey //
            </span>
          </h2>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative max-w-5xl mx-auto">
          {/* Center line */}
          <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent -translate-x-1/2" />

          {/* Cards */}
          {experience.map((exp, i) => (
            <TimelineCard key={exp.id} exp={exp} index={i} />
          ))}

          {/* End dot */}
          <div className="relative flex justify-start md:justify-center pl-1 md:pl-0 mt-4">
            <div className="w-2 h-2 rounded-full bg-[#1A1A1A] border border-white/[0.08]" />
          </div>
        </div>

      </div>
    </section>
  )
}
