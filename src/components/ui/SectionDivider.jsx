export default function SectionDivider() {
  return (
    <div className="relative py-16 md:py-24 overflow-hidden flex items-center justify-center">
      <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      <div className="w-2 h-2 rounded-full bg-accent/40 shadow-[0_0_12px_rgba(99,102,241,0.3)] relative z-10" />
    </div>
  )
}
