import { motion } from 'framer-motion'
import { scrollToSection } from '../../lib/utils'
import { profile, socials } from '../../data/profile'
import { BRAND_ICON_MAP, GithubIcon } from '../ui/BrandIcons'

const SITE_MAP = [
  { label: 'About',      id: 'about'      },
  { label: 'Experience', id: 'experience' },
  { label: 'Tech Stack', id: 'techstack'  },
  { label: 'Projects',   id: 'projects'   },
  { label: 'Contact',    id: 'contact'    },
]

/* ── SW Monogram (large, footer version) ── */
function FooterMonogram() {
  return (
    <div className="relative w-14 h-14">
      <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="56" height="56" rx="12" fill="#111111" />
        <rect x="0.5" y="0.5" width="55" height="55" rx="11.5" stroke="white" strokeOpacity="0.06" />
        {/* S */}
        <path d="M11 17h11a3 3 0 013 3v1.5a3 3 0 01-3 3H13a3 3 0 00-3 3V29a3 3 0 003 3h13"
          stroke="#00D9A8" strokeWidth="2" strokeLinecap="round" />
        {/* W */}
        <path d="M29 17l3 15 4.5-10 4.5 10 3-15"
          stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.04] bg-[#0A0A0A]">
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="section-container relative z-10">

        {/* ── Top zone ── */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-start">

          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <FooterMonogram />
              <div>
                <p className="font-display font-700 text-white text-lg leading-tight">Sidik Waluya</p>
                <p className="font-mono text-[11px] text-[#52525B] mt-0.5">Fullstack Developer · Bandung, ID</p>
              </div>
            </div>

            <p className="text-[#52525B] text-sm leading-relaxed max-w-sm">
              Building enterprise-grade web systems with clean code and thoughtful architecture. Open to interesting problems.
            </p>

            {/* Availability status */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-[#00D9A8]/15 bg-[#00D9A8]/[0.05]">
              <span className="w-2 h-2 rounded-full bg-[#00D9A8] animate-mint-pulse" />
              <span className="font-mono text-[11px] text-[#00D9A8]">Available for work</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socials.map(social => {
                const Icon = BRAND_ICON_MAP[social.icon] || GithubIcon
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="w-11 h-11 rounded-lg border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-[#3F3F46] hover:text-[#00D9A8] hover:border-[#00D9A8]/20 hover:bg-[#00D9A8]/[0.04] transition-all duration-300 cursor-pointer"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Site map */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-2">
            <div>
              <p className="font-mono text-[10px] text-[#3F3F46] uppercase tracking-widest mb-4">Navigation</p>
              <ul className="space-y-2.5">
                {SITE_MAP.map(link => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-[#52525B] text-sm hover:text-[#00D9A8] transition-colors duration-200 font-mono"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#3F3F46] uppercase tracking-widest mb-4">Contact</p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[#52525B] text-sm hover:text-[#00D9A8] transition-colors duration-200 font-mono text-[11px] break-all"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-[#52525B] text-sm hover:text-[#00D9A8] transition-colors duration-200 font-mono"
                  >
                    {profile.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-5 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-[#3F3F46]">
            © {year} Sidik Waluya · Built with React + Vite + Tailwind CSS
          </p>

          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 font-mono text-[10px] text-[#3F3F46] hover:text-[#00D9A8] transition-colors duration-200 uppercase tracking-widest group"
            aria-label="Back to top"
          >
            Back to top
            <svg className="w-3 h-3 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

      </div>
    </footer>
  )
}
