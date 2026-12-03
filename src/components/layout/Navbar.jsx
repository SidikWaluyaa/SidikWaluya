import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Menu } from 'lucide-react'
import { scrollToSection } from '../../lib/utils'

const NAV_ITEMS = [
  { label: 'About',      id: 'about'      },
  { label: 'Experience', id: 'experience' },
  { label: 'Stack',      id: 'techstack'  },
  { label: 'Projects',   id: 'projects'   },
  { label: 'Contact',    id: 'contact'    },
]

/* ── SW Monogram SVG ── */
function SWLogo({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Go to top" className="group flex items-center gap-3 py-2 px-3 -ml-3 rounded-lg">
      {/* SVG Monogram */}
      <div className="relative w-9 h-9">
        <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Background rect */}
          <rect width="36" height="36" rx="8" fill="#FFFFFF" />
          <rect x="0.5" y="0.5" width="35" height="35" rx="7.5" stroke="#10201B" strokeOpacity="0.08" />
          {/* S letter */}
          <path
            d="M8 11h7a2 2 0 012 2v1a2 2 0 01-2 2H9a2 2 0 00-2 2v1a2 2 0 002 2h8"
            stroke="#047857"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="transition-all duration-500 group-hover:stroke-[#10201B]"
          />
          {/* W letter */}
          <path
            d="M19 11l2 10 3-7 3 7 2-10"
            stroke="#10201B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-500 group-hover:stroke-[#047857]"
          />
        </svg>
        {/* Glow */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#047857]/5 blur-sm" />
      </div>
      <div className="hidden sm:block">
        <span className="font-display font-700 text-sm text-[#10201B] tracking-tight">Sidik Waluya</span>
      </div>
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 100)

      // Active section detection
      const ids = ['hero', ...NAV_ITEMS.map(n => n.id)]
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(ids[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNav(id) {
    scrollToSection(id)
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'nav-frosted' : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <SWLogo onClick={() => handleNav('hero')} />

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3.5 py-1.5 text-sm transition-all duration-200 rounded-md ${
                    activeSection === item.id
                      ? 'text-[#10201B] font-medium'
                      : 'text-[#5B6470] hover:text-[#4B5563]'
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-[#10201B]/[0.06] rounded-md border border-[#10201B]/[0.10]"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Right: Status + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <span className="mono-badge-accent flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#047857] animate-mint-pulse inline-block" />
                Open to work
              </span>
              <button
                onClick={() => handleNav('contact')}
                className="text-sm px-4 py-1.5 rounded-lg border border-[#10201B]/15 text-[#4B5563] hover:text-[#10201B] hover:border-[#10201B]/30 hover:bg-[#10201B]/[0.03] transition-all duration-200"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Get in touch
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-11 h-11 rounded-xl bg-[#10201B]/[0.03] border border-[#10201B]/[0.10] flex items-center justify-center text-[#4B5563] hover:text-[#10201B] transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#FAFAF7]/98 backdrop-blur-2xl md:hidden"
          >
            <div className="section-container pt-20 pb-8">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    onClick={() => handleNav(item.id)}
                    className={`text-left px-4 py-3.5 rounded-xl text-lg font-display font-600 transition-all ${
                      activeSection === item.id
                        ? 'text-[#047857]'
                        : 'text-[#4B5563] hover:text-[#10201B]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-[#10201B]/[0.10]">
                <span className="mono-badge-accent flex items-center gap-1.5 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#047857] animate-mint-pulse inline-block" />
                  Open to work
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
