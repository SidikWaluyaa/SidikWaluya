import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { scrollToSection } from '../../lib/utils'
import { profile, socials } from '../../data/profile'
import { GithubIcon, LinkedinIcon, InstagramIcon, BRAND_ICON_MAP } from '../ui/BrandIcons'

/* ── Letter-by-letter reveal animation ── */
function KineticWord({ text, className = '', delay = 0, outline = false }) {
  return (
    <span className={`inline-flex overflow-hidden pb-1 pr-2 sm:pr-3 md:pr-4 ${className}`} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: delay + i * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
          style={outline ? {
            WebkitTextStroke: '1.5px #00D9A8',
            color: 'transparent',
          } : {}}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

/* ── Terminal prompt line ── */
function TerminalPrompt({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0
      const timer = setInterval(() => {
        if (i <= text.length) {
          setDisplayed(text.slice(0, i))
          i++
        } else {
          setDone(true)
          clearInterval(timer)
        }
      }, 28)
      return () => clearInterval(timer)
    }, delay * 1000)
    return () => clearTimeout(timeout)
  }, [text, delay])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay - 0.1, duration: 0.3 }}
      className="flex items-start gap-2 py-0.5"
    >
      <span className="text-[#00D9A8] font-mono text-xs sm:text-sm select-none mt-[3px]">{'>'}</span>
      <span className="text-[#A1A1AA] font-mono text-xs sm:text-sm tracking-wide break-words flex-1">
        {displayed}
        {!done && <span className="animate-blink text-[#00D9A8]">_</span>}
      </span>
    </motion.div>
  )
}

/* ── Stats Bar ── */
function StatsBar() {
  const stats = [
    { label: 'Projects Shipped', value: '5+' },
    { label: 'Years of Building', value: '2+' },
    { label: 'GPA', value: '3.70' },
    { label: 'Location', value: 'Bandung, ID' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2, duration: 0.6 }}
      className="w-full border-t border-b sm:border-b-0 border-white/[0.05] bg-[#0A0A0A]/80 backdrop-blur-sm sm:absolute sm:bottom-0 sm:left-0 sm:right-0 mt-10 sm:mt-0"
    >
      <div className="section-container">
        <div className="flex items-center justify-between gap-4 py-3.5 overflow-x-auto scrollbar-hide">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-4 shrink-0">
              {i > 0 && <span className="w-px h-4 bg-white/[0.08] hidden sm:block" />}
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#00D9A8] font-600">{stat.value}</span>
                <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest hidden sm:block">{stat.label}</span>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A8] animate-mint-pulse" />
            <span className="font-mono text-[10px] text-[#00D9A8] uppercase tracking-widest">Available</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const photoRef = useRef(null)

  // Subtle parallax on photo
  useEffect(() => {
    const onScroll = () => {
      if (photoRef.current) {
        const scrollY = window.scrollY
        photoRef.current.style.transform = `translateY(${scrollY * 0.12}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── Background Portrait ── */}
      <div className="absolute top-0 right-0 w-full lg:w-[50%] h-full pointer-events-none select-none overflow-hidden z-0">
        {/* Image */}
        <div className="absolute inset-0 opacity-20 lg:opacity-30">
          <img
            src="/1.webp"
            alt={profile.name}
            className="w-full h-full object-cover object-[center_15%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            onError={(e) => { e.currentTarget.src = '/fallback.webp'; e.currentTarget.onerror = null }}
          />
        </div>
        {/* Left mask (fade to dark bg #0A0A0A) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-transparent" />
        {/* Bottom mask (fade to dark bg #0A0A0A) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 flex items-center relative z-10">
        <div className="section-container w-full pt-20 pb-24">
          <div className="max-w-3xl lg:max-w-4xl">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-px bg-[#00D9A8]" />
              <span className="font-mono text-[11px] text-[#00D9A8] uppercase tracking-[0.2em]">
                Fullstack Developer · Bandung, ID
              </span>
            </motion.div>

            {/* Giant Name */}
            <div className="overflow-hidden mb-2">
              <h1 className="font-display font-800 leading-[0.88] tracking-[-0.04em]">
                <div className="overflow-hidden mb-1">
                  <KineticWord
                    text="SIDIK"
                    delay={0.4}
                    className="text-[clamp(2.75rem,9.5vw,7.5rem)] text-white"
                  />
                </div>
                <div className="overflow-hidden">
                  <KineticWord
                    text="WALUYA"
                    delay={0.6}
                    outline={true}
                    className="text-[clamp(2.75rem,9.5vw,7.5rem)]"
                  />
                </div>
              </h1>
            </div>

            {/* Terminal prompts */}
            <div className="mt-8 mb-10 space-y-2 pl-1">
              <TerminalPrompt text="role = 'Fullstack Web Developer & Data Analyst'" delay={1.5} />
              <TerminalPrompt text="stack = ['Laravel', 'React', 'MySQL', 'REST API']" delay={1.9} />
              <TerminalPrompt text="status = 'Open to Opportunities'" delay={2.3} />
            </div>

            {/* CTA Buttons + Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="group flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#00D9A8] text-[#0A0A0A] font-600 text-sm font-display transition-all duration-300 hover:bg-[#00F0BC] hover:shadow-[0_0_24px_rgba(0,217,168,0.35)] active:scale-[0.97]"
              >
                View Projects
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-white/10 text-[#A1A1AA] font-medium text-sm transition-all duration-300 hover:text-white hover:border-white/20 hover:bg-white/[0.03] active:scale-[0.97]"
              >
                Contact Me
              </button>

              {/* Custom Experience Badge */}
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] shadow-sm select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A8] animate-mint-pulse" />
                <span className="font-mono text-xs text-[#A1A1AA]">2+ Yrs Exp</span>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              {socials.map(social => {
                const Icon = BRAND_ICON_MAP[social.icon] || GithubIcon
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="w-11 h-11 rounded-lg border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-[#52525B] hover:text-[#00D9A8] hover:border-[#00D9A8]/20 hover:bg-[#00D9A8]/05 transition-all duration-300 cursor-pointer"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
              <span className="w-px h-4 bg-white/[0.08]" />
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[11px] text-[#52525B] hover:text-[#00D9A8] transition-colors duration-200"
              >
                {profile.email}
              </a>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 z-10"
      >
        <button
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center gap-2 group"
        >
          <span className="font-mono text-[9px] text-[#3F3F46] uppercase tracking-[0.2em] group-hover:text-[#52525B] transition-colors">
            [scroll]
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-[#3F3F46] to-transparent"
          />
        </button>
      </motion.div>

      {/* ── Stats Bar ── */}
      <StatsBar />
    </section>
  )
}
