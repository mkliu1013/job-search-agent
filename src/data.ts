import type { Job, PipelineFile, Rto } from './types'

const RTO_VALUES: Rto[] = ['Remote', 'Hybrid', 'On-site']

function normalizeRto(value: unknown): Rto {
  const v = String(value ?? '').trim().toLowerCase().replace(/[\s_]/g, '-')
  if (v === 'remote') return 'Remote'
  if (v === 'hybrid') return 'Hybrid'
  if (v === 'on-site' || v === 'onsite' || v === 'in-office' || v === 'office') return 'On-site'
  return RTO_VALUES.includes(value as Rto) ? (value as Rto) : 'Hybrid'
}

/** Accepts loosely-shaped agent output and returns clean, sorted jobs. */
export function normalizeJobs(input: unknown): Job[] {
  const raw = Array.isArray(input) ? input : (input as PipelineFile)?.jobs
  if (!Array.isArray(raw)) return []

  return raw
    .filter((j) => j && j.company && j.title)
    .map((j, i): Job => ({
      id: String(j.id ?? `${j.company}-${j.title}-${i}`),
      company: String(j.company),
      title: String(j.title),
      url: String(j.url ?? '#'),
      description: String(j.description ?? ''),
      relevance: Math.max(0, Math.min(100, Math.round(Number(j.relevance) || 0))),
      salary: String(j.salary ?? '—'),
      rto: normalizeRto(j.rto),
      keywords: (Array.isArray(j.keywords) ? j.keywords : []).map(String).slice(0, 3),
      source: j.source,
      fetchedAt: j.fetchedAt,
      ...(j.fit && typeof j.fit === 'object' ? { fit: j.fit } : {}),
      ...(Array.isArray(j.flags) ? { flags: j.flags.map(String) } : {}),
      ...(j.closed === true || String(j.status ?? '').toLowerCase() === 'closed' ? { closed: true } : {}),
    }))
    .sort((a, b) => b.relevance - a.relevance)
}

export async function loadPipeline(): Promise<Job[]> {
  // Served from data/pipeline.json by the local dev server (see vite.config.ts).
  // Add ?demo to the address to preview with the sample pipeline instead of your own.
  const demo = new URLSearchParams(window.location.search).has('demo')
  const res = await fetch(`/api/data/pipeline${demo ? '?demo' : ''}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return normalizeJobs(await res.json())
}
