import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const el = document.documentElement
      const scrolled = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-px bg-transparent pointer-events-none">
      <div
        className="h-full bg-[#00D9A8] transition-none"
        style={{
          width: `${progress}%`,
          boxShadow: '0 0 8px rgba(0,217,168,0.5)',
        }}
      />
    </div>
  )
}
