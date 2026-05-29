import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experience } from '../../data/experience'

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  if (!experience || experience.length === 0) return null

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* ── Background Ambient Glow ── */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#00D9A8]/03 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] rounded-full bg-[#00D9A8]/01 blur-[120px] pointer-events-none z-0" />

      <div className="section-container relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="section-label mb-4">Experience</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] font-800 text-white leading-[1.05] tracking-tight">
            Professional<br />
            <span style={{ WebkitTextStroke: '1px #A1A1AA', color: 'transparent' }}>
              Journey //
            </span>
          </h2>
        </motion.div>

        {/* ── Expanding Flex Cards ── */}
        <div className="w-full flex flex-col md:flex-row items-stretch gap-4 md:h-[620px]">
          {experience.map((exp, idx) => {
            const isActive = activeIndex === idx
            const isFirst = idx === 0
            
            // Suitcase and book vector icons tailored to each card
            const icon = idx === 0 ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            )

            // Maps active image background assets inside public directory (/3.webp, /4.webp)
            const bgImage = idx === 0 ? '/3.webp' : '/4.webp'

            return (
              <div
                key={exp.id}
                onClick={() => setActiveIndex(idx)}
                style={{ 
                  flex: isActive ? 'var(--flex-active)' : 'var(--flex-inactive)'
                }}
                className={`relative overflow-hidden cursor-pointer pointer-events-auto z-20 transition-all duration-700 ease-[cubic-bezier(0.05,0.61,0.41,0.95)] flex flex-col justify-end p-5 md:p-7 border bg-[#111] group rounded-2xl shadow-xl min-h-[110px] md:min-h-0
                  ${isActive 
                    ? 'border-[#00D9A8]/20 bg-black/10' 
                    : 'border-white/[0.04] bg-[#111] hover:border-white/[0.1] hover:bg-[#141414]'
                  }
                `}
              >
                {/* ── Background image cover with smooth scaling & opacity transitions ── */}
                <div 
                  className={`absolute inset-0 bg-cover bg-center transition-all duration-700 z-0
                    ${isActive ? 'opacity-[0.22] scale-100' : 'opacity-[0.06] group-hover:opacity-[0.10] scale-105'}
                  `}
                  style={{ backgroundImage: `url(${bgImage})` }}
                />
                
                {/* ── Dark gradient overlay ── */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-0 transition-opacity duration-700
                  ${isActive ? 'opacity-90' : 'opacity-70'}
                `} />

                {/* ── Active vertical left border line accent ── */}
                <div className={`absolute top-0 bottom-0 left-0 w-1 transition-all duration-500 z-10
                  ${isActive ? 'bg-[#00D9A8]' : 'bg-transparent group-hover:bg-white/10'}
                `} />

                {/* ── COLLAPSED STATE LAYOUT ── */}
                <div className={`flex flex-row md:flex-col items-center gap-4 relative z-10 select-none transition-all duration-500 w-full md:h-full md:justify-between md:py-4
                  ${isActive ? 'opacity-0 pointer-events-none absolute invisible' : 'opacity-100 flex'}
                `}>
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#52525B] group-hover:text-[#00D9A8] transition-colors shrink-0">
                    {icon}
                  </div>
                  {/* Text rotated -90deg and positioned absolutely on desktop to prevent browser overflow clipping */}
                  <div className="flex flex-col gap-1.5 justify-center items-center shrink-0 md:absolute md:top-[50%] md:left-[50%] md:-translate-x-1/2 md:-translate-y-1/2 md:-rotate-90 md:origin-center md:whitespace-nowrap md:w-[300px] md:my-0">
                    <span className="font-display font-700 text-white text-base leading-none tracking-wide whitespace-nowrap">{exp.company}</span>
                    <span className="font-mono text-[9px] text-[#52525B] uppercase tracking-widest leading-none mt-1 md:mt-2 whitespace-nowrap">{exp.period}</span>
                  </div>
                </div>

                {/* ── EXPANDED STATE LAYOUT ── */}
                <div className={`flex flex-col relative z-10 w-full transition-all duration-500 overflow-hidden
                  ${isActive ? 'opacity-100 max-h-[1000px] pointer-events-auto' : 'opacity-0 max-h-0 pointer-events-none invisible absolute'}
                `}>
                  {/* Badges & Meta Info */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="mono-badge-accent flex items-center gap-1.5 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A8] animate-mint-pulse" />
                      {exp.period}
                    </span>
                    {isFirst && (
                      <span className="mono-badge bg-white/[0.04] border-white/[0.06] py-1 text-white/50">Active Project</span>
                    )}
                  </div>

                  {/* Header Title & Subtitle */}
                  <div className="mb-4">
                    <h3 className="font-display font-800 text-white text-xl sm:text-2xl lg:text-3xl tracking-tight leading-tight">{exp.role}</h3>
                    <p className="font-mono text-xs text-[#00D9A8] mt-1.5 tracking-wider uppercase font-600">{exp.company}</p>
                  </div>

                  {/* Description text */}
                  <p className="text-[#8E8E9F] text-sm leading-relaxed mb-5 border-l-2 border-[#00D9A8]/45 pl-4 italic">
                    {exp.description}
                  </p>

                  {/* Achievements List (with custom styled scrollbar) */}
                  <div className="flex flex-col gap-2.5 mb-6 max-h-[170px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/[0.08] scrollbar-track-transparent shrink-0">
                    {exp.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-snug">
                        <span className="font-mono text-[#00D9A8] text-xs mt-0.5 select-none shrink-0">{'>'}</span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.05] shrink-0">
                    {exp.technologies.map(tech => (
                      <span key={tech} className="mono-badge bg-white/[0.02] border-white/[0.06] hover:border-[#00D9A8]/20 hover:text-[#00D9A8] hover:bg-[#00D9A8]/03 transition-all duration-300">{tech}</span>
                    ))}
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
