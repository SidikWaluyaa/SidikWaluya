import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { FolderOpen, Tag, Star, Activity, BarChart3, TrendingUp } from 'lucide-react'
import { projects } from '../../data/projects'
import { techStack } from '../../data/techStack'

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const done = useRef(false)

  useEffect(() => {
    if (inView && !done.current) {
      done.current = true
      const num = parseInt(target) || 0
      let cur = 0
      const step = num / 40
      const t = setInterval(() => {
        cur += step
        if (cur >= num) { setCount(num); clearInterval(t) }
        else setCount(Math.floor(cur))
      }, 35)
      return () => clearInterval(t)
    }
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ── Custom tooltip ── */
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bento-card px-3 py-2 shadow-xl border-[#047857]/10">
      <p className="font-display font-600 text-[#10201B] text-sm">{label}</p>
      <p className="font-mono text-[#047857] text-xs mt-0.5">{payload[0].value} projects</p>
    </div>
  )
}

const CHART_COLORS = ['#047857', '#6D28D9', '#B45309', '#0F766E', '#1D4ED8']

export default function Dashboard() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  const totalProjects = projects.length
  const categories = [...new Set(projects.map(p => p.category))]
  const featuredCount = projects.filter(p => p.featured).length
  const totalTech = techStack.length

  const chartData = categories.map(cat => ({
    name: cat.length > 15 ? cat.slice(0, 15) + '…' : cat,
    count: projects.filter(p => p.category === cat).length,
  }))

  const techCats = [...new Set(techStack.map(t => t.category))]
  const techData = techCats.map(cat => ({
    name: cat,
    count: techStack.filter(t => t.category === cat).length,
  }))

  const stats = [
    { icon: FolderOpen, label: 'Projects',     value: totalProjects,    suffix: '+' },
    { icon: Tag,        label: 'Categories',   value: categories.length, suffix: '' },
    { icon: Star,       label: 'Featured',     value: featuredCount,     suffix: '' },
    { icon: Activity,   label: 'Technologies', value: totalTech,         suffix: '+' },
  ]

  return (
    <section id="dashboard" className="section-padding relative">
      <div className="section-container">

        {/* ── Header ── */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-label mb-4">Analytics</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-800 text-[#10201B] leading-[1.05] tracking-tight">
            Project<br />
            <span style={{ WebkitTextStroke: '1px #4B5563', color: 'transparent' }}>
              Dashboard //
            </span>
          </h2>
        </motion.div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="bento-card p-5 flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-[#047857]/08 border border-[#047857]/15 flex items-center justify-center shrink-0">
                  <s.icon className="w-4.5 h-4.5 text-[#047857]" />
                </div>
                <div>
                  <p className="font-display font-800 text-[#10201B] text-xl leading-none">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="font-mono text-[10px] text-[#5B6470] uppercase tracking-widest mt-1">{s.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Charts ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bento-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-4 h-4 text-[#047857]" />
                <h3 className="font-display font-600 text-[#10201B] text-sm">Projects by Category</h3>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={chartData} barCategoryGap="25%">
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#5B6470', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#5B6470', fontSize: 10 }}
                      allowDecimals={false}
                    />
                    <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(16,32,27,0.02)' }} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {chartData.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Tech distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="bento-card p-6 h-full">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-4 h-4 text-[#047857]" />
                <h3 className="font-display font-600 text-[#10201B] text-sm">Tech Distribution</h3>
              </div>
              <div className="space-y-5">
                {techData.map((item, i) => {
                  const max = Math.max(...techData.map(d => d.count))
                  const pct = (item.count / max) * 100
                  return (
                    <div key={item.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-xs text-[#4B5563]">{item.name}</span>
                        <span className="font-mono text-[10px] text-[#5B6470]">{item.count} tools</span>
                      </div>
                      <div className="skill-bar-track">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          animate={titleInView ? { width: `${pct}%` } : {}}
                          transition={{ duration: 1.2, delay: 0.6 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            background: `linear-gradient(90deg, ${CHART_COLORS[i % CHART_COLORS.length]}, ${CHART_COLORS[(i + 1) % CHART_COLORS.length]}40)`,
                            boxShadow: `0 0 6px ${CHART_COLORS[i % CHART_COLORS.length]}40`,
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
