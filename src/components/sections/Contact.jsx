import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock } from 'lucide-react'
import { profile, socials } from '../../data/profile'
import { BRAND_ICON_MAP, GithubIcon } from '../ui/BrandIcons'

function ContactCard({ icon: Icon, label, value, href, delay = 0, inView }) {
  const content = (
    <div className="flex items-center gap-4 group">
      <div className="w-10 h-10 rounded-xl bg-[#DDE3DF] border border-[#10201B]/[0.10] flex items-center justify-center shrink-0 group-hover:border-[#047857]/20 group-hover:bg-[#047857]/05 transition-all duration-300">
        <Icon className="w-4.5 h-4.5 text-[#5B6470] group-hover:text-[#047857] transition-colors duration-300" />
      </div>
      <div>
        <p className="font-mono text-[9px] text-[#6B7280] uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-[#4B5563] text-sm group-hover:text-[#10201B] transition-colors duration-200">{value}</p>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {href ? (
        <a href={href} className="bento-card p-4 block">{content}</a>
      ) : (
        <div className="bento-card p-4">{content}</div>
      )}
    </motion.div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const waLink = `https://wa.me/${profile.whatsapp}?text=Halo%20${profile.name}%2C%20saya%20tertarik%20dengan%20portofolio%20Anda.`

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <div ref={ref} className="max-w-4xl">

          {/* ── Section label ── */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            Contact
          </motion.p>

          {/* ── Giant CTA Heading ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-12"
          >
            <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-800 text-[#10201B] leading-[0.95] tracking-tight mb-6">
              Let's build<br />
              <span style={{ WebkitTextStroke: '1.5px #047857', color: 'transparent' }}>
                something.
              </span>
            </h2>
            <p className="text-[#5B6470] text-base leading-relaxed max-w-lg">
              Open to freelance projects, full-time roles, and interesting collaborations. If you have an idea — let's talk.
            </p>
          </motion.div>

          {/* ── Email CTA (huge) ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mb-12"
          >
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-4"
            >
              <span className="font-display font-700 text-[clamp(1rem,3vw,1.75rem)] text-[#5B6470] group-hover:text-[#047857] transition-colors duration-300 border-b border-[#5B6470]/30 group-hover:border-[#047857]/50 pb-1 transition-all">
                {profile.email}
              </span>
              <span className="w-8 h-8 rounded-lg border border-[#10201B]/[0.10] bg-[#10201B]/[0.02] flex items-center justify-center text-[#5B6470] group-hover:text-[#047857] group-hover:border-[#047857]/20 group-hover:bg-[#047857]/05 transition-all duration-300">
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </a>
          </motion.div>

          {/* ── Quick Action Buttons ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-3 mb-14"
          >
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#047857] text-white font-display font-600 text-sm transition-all duration-300 hover:bg-[#065F46] hover:shadow-[0_0_20px_rgba(4,120,87,0.3)] active:scale-[0.97]"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#10201B]/15 text-[#4B5563] text-sm transition-all duration-300 hover:text-[#10201B] hover:border-[#10201B]/30 hover:bg-[#10201B]/[0.03] active:scale-[0.97]"
            >
              Send Email
            </a>
          </motion.div>

          {/* ── Contact Info Cards (3 in a row) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ContactCard
              icon={MapPin}
              label="Location"
              value={profile.location}
              delay={0.4}
              inView={inView}
            />
            <ContactCard
              icon={Clock}
              label="Availability"
              value={profile.availability}
              delay={0.5}
              inView={inView}
            />
            <ContactCard
              icon={({ className }) => (
                <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              )}
              label="Phone"
              value={profile.phone}
              href={`tel:${profile.phone}`}
              delay={0.6}
              inView={inView}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
