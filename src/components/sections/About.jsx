import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { MagicBentoGrid, MagicBentoCard } from '../ui/MagicBento'

/* ── Fade-up wrapper ── */
function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Animated Jumbo Stat ── */
function JumboStat({ value, label, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isLong = value.length > 2

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <MagicBentoCard
        enableStars={true}
        enableBorderGlow={true}
        enableTilt={true}
        clickEffect={true}
        enableMagnetism={true}
        particleCount={8}
        glowColor="4, 120, 87"
        className="bento-card p-5 sm:p-6 flex flex-col justify-between min-h-[140px] relative overflow-hidden group"
      >
        {/* Background accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#047857]/0 via-[#047857]/20 to-[#047857]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest">{label}</span>
        <span
          className={`font-display font-800 text-[#10201B] leading-none tracking-tight ${
            isLong ? 'text-[clamp(2.25rem,5.5vw,3.5rem)]' : 'text-[clamp(3rem,7vw,5rem)]'
          }`}
          style={{ WebkitTextStroke: '0px' }}
        >
          {value}
          <span className="text-[#047857]">.</span>
        </span>
      </MagicBentoCard>
    </motion.div>
  )
}

/* ── Soft Skill Tag ── */
function SkillTag({ skill, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay }}
      className="inline-flex items-center font-mono text-[11px] text-[#5B6470] hover:text-[#047857] transition-colors duration-200 cursor-default"
    >
      <span className="text-[#047857]/40 mr-1">#</span>{skill.toLowerCase().replace(/ /g, '_')}
    </motion.span>
  )
}

export default function About() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">

        {/* ── Section Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-4">About</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-800 text-[#10201B] leading-[1.05] tracking-tight">
            Engineer by trade,<br />
            <span style={{ WebkitTextStroke: '1px #4B5563', color: 'transparent' }}>
              builder by passion.
            </span>
          </h2>
        </motion.div>

        {/* ── Bento Grid with MagicBento spotlight ── */}
        <MagicBentoGrid
          enableSpotlight={true}
          enableBorderGlow={true}
          spotlightRadius={350}
          glowColor="4, 120, 87"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        >

          {/* ── Jumbo Stats (top row) ── */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <JumboStat value={`${projects.length}+`} label="Projects Shipped" delay={0.1} />
            <JumboStat value={profile.yearsExp}       label="Years Building"   delay={0.2} />
            <JumboStat value={profile.gpa}            label="Academic GPA"     delay={0.3} />
          </div>

          {/* ── Education Card ── */}
          <FadeUp delay={0.2} className="lg:col-span-4">
            <MagicBentoCard
              enableStars={true}
              enableBorderGlow={true}
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
              particleCount={10}
              glowColor="4, 120, 87"
              className="bento-card p-6 h-full min-h-[140px] flex flex-col justify-between relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest">Education</span>
                <span className="mono-badge">2022–2025</span>
              </div>
              <div>
                <p className="font-display font-700 text-[#10201B] text-lg leading-tight">{profile.university}</p>
                <p className="font-mono text-[11px] text-[#5B6470] mt-1">{profile.education}</p>
              </div>
              {/* Decorative corner */}
              <div className="absolute bottom-3 right-3 font-mono text-[8px] text-[#DDE3DF] select-none">
                GPA_3.70/4.00
              </div>
            </MagicBentoCard>
          </FadeUp>

          {/* ── Bio Card (full width) ── */}
          <FadeUp delay={0.3} className="lg:col-span-8">
            <MagicBentoCard
              enableStars={false}
              enableBorderGlow={true}
              enableTilt={false}
              clickEffect={true}
              enableMagnetism={false}
              glowColor="4, 120, 87"
              className="bento-card p-7 h-full relative overflow-hidden border-l-2 border-l-[#047857]/30"
            >
              {/* Noise texture */}
              <div className="absolute inset-0 opacity-[0.02]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
              />
              <div className="relative z-10">
                <span className="font-mono text-[10px] text-[#047857] uppercase tracking-widest mb-4 block">// who i am</span>
                <p className="text-[#4B5563] leading-relaxed text-[0.9375rem]">
                  {profile.bio}
                </p>
                <div className="mt-5 pt-5 border-t border-[#10201B]/[0.10]">
                  <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-[#5B6470]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-mono text-[11px] text-[#5B6470]">{profile.location}</span>
                  </div>
                </div>
              </div>
            </MagicBentoCard>
          </FadeUp>

          {/* ── Soft Skills Card ── */}
          <FadeUp delay={0.4} className="lg:col-span-4">
            <MagicBentoCard
              enableStars={true}
              enableBorderGlow={true}
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
              particleCount={6}
              glowColor="4, 120, 87"
              className="bento-card p-6 h-full"
            >
              <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest mb-5 block">
                // mindset
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-3">
                {profile.softSkills.map((skill, i) => (
                  <SkillTag key={skill} skill={skill} delay={0.5 + i * 0.06} />
                ))}
              </div>
            </MagicBentoCard>
          </FadeUp>

          {/* ── Photo Card ── */}
          <FadeUp delay={0.2} className="lg:col-span-4">
            <MagicBentoCard
              enableStars={false}
              enableBorderGlow={true}
              enableTilt={true}
              clickEffect={false}
              enableMagnetism={true}
              glowColor="4, 120, 87"
              className="bento-card h-full min-h-[300px] overflow-hidden relative group"
            >
              <img
                src="/2.webp"
                alt="About Sidik Waluya"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                style={{ minHeight: '300px' }}
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.src = '/fallback.webp'; e.currentTarget.onerror = null }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF7] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] text-[#047857] uppercase tracking-widest">"Always shipping."</p>
              </div>
              {/* Corner brackets */}
              <div className="absolute inset-2 pointer-events-none opacity-50">
                <div className="corner-bracket corner-tl" />
                <div className="corner-bracket corner-br" />
              </div>
            </MagicBentoCard>
          </FadeUp>

          {/* ── Currently working ── */}
          <FadeUp delay={0.5} className="lg:col-span-8">
            <MagicBentoCard
              enableStars={true}
              enableBorderGlow={true}
              enableTilt={false}
              clickEffect={true}
              enableMagnetism={true}
              particleCount={10}
              glowColor="4, 120, 87"
              className="bento-card p-6"
            >
              <span className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest mb-4 block">
                // currently
              </span>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#047857]/08 border border-[#047857]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#047857]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-display font-700 text-[#10201B]">Staff IT & Fullstack Developer</p>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#047857] animate-mint-pulse" />
                  </div>
                  <p className="text-[#5B6470] font-mono text-xs">@ PT Sedjahtera Boga Kreasi · Dec 2026 — Present</p>
                  <p className="text-[#4B5563] text-sm mt-2 leading-relaxed">
                    Previously at Shoe Workshop (Jan — Nov 2026): built & architected an end-to-end web ERP & CRM used by ±30 users to manage ±1,150 orders/month — from CS and workshop to QC and delivery.
                  </p>
                </div>
              </div>
            </MagicBentoCard>
          </FadeUp>

        </MagicBentoGrid>
      </div>
    </section>
  )
}
