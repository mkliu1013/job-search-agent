const MONOGRAM_TINTS = ['indigo', 'teal', 'pink', 'blue', 'violet', 'green'] as const

/** Stable tint class for a company monogram. */
export function tintFor(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997
  return `tint-${MONOGRAM_TINTS[h % MONOGRAM_TINTS.length]}`
}

export function initialOf(name: string) {
  return name.trim().charAt(0).toUpperCase() || '?'
}

/** Today's date in local time as YYYY-MM-DD. */
export function todayIso() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function parseIso(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function formatDate(iso: string) {
  return parseIso(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** "Dec 7", or "Dec 7, 2025" when not this year. */
export function formatShortDate(iso: string) {
  const d = parseIso(iso)
  const sameYear = d.getFullYear() === new Date().getFullYear()
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })
}

export function timeAgo(iso: string) {
  const days = Math.round((parseIso(todayIso()).getTime() - parseIso(iso).getTime()) / 86_400_000)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 14) return `${days} days ago`
  if (days < 60) return `${Math.round(days / 7)} weeks ago`
  return `${Math.round(days / 30)} months ago`
}
