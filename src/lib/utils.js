export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export function getCategoryColor(category) {
  const colors = {
    'Web Application': { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20' },
    'Company Profile': { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    'Mobile App': { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
    'E-Commerce': { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20' },
    'Design': { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  }
  return colors[category] || { bg: 'bg-dark-500/10', text: 'text-dark-300', border: 'border-dark-500/20' }
}

export function getCategoryIcon(category) {
  const icons = {
    Backend: 'Server',
    Frontend: 'Monitor',
    Tools: 'Wrench',
  }
  return icons[category] || 'Code'
}
