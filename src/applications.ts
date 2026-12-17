import { STATUSES, type Application, type StatusChange, type ApplicationsFile, type Dismissed, type DismissedFile, type Job, type Status } from './types'

/** ?demo in the address: sample data, kept in memory only. */
export const isDemo = () => new URLSearchParams(window.location.search).has('demo')
const q = () => (isDemo() ? '?demo' : '')
const API = '/api/data/applications'
const DISMISSED_API = '/api/data/dismissed'

function normalizeStatus(value: unknown): Status {
  const v = String(value ?? '').trim().toLowerCase()
  const match = STATUSES.find((s) => s.toLowerCase() === v)
  if (match) return match
  if (v === 'applied') return 'Submitted'
  if (v === 'interview' || v === 'interviews') return 'Interviewing'
  return 'Submitted'
}

/** Accepts loosely-shaped input and returns clean applications, newest first. */
export function normalizeApplications(input: unknown): Application[] {
  const raw = Array.isArray(input) ? input : (input as ApplicationsFile)?.applications
  if (!Array.isArray(raw)) return []
  return raw
    .filter((a) => a && a.company && a.title)
    .map(
      (a, i): Application => ({
        id: String(a.id ?? `${a.company}-${a.title}-${i}`),
        company: String(a.company),
        title: String(a.title),
        url: String(a.url ?? ''),
        submittedAt: /^\d{4}-\d{2}-\d{2}$/.test(String(a.submittedAt)) ? String(a.submittedAt) : '1970-01-01',
        status: normalizeStatus(a.status),
        ...(typeof a.note === 'string' && a.note.trim() ? { note: a.note.trim() } : {}),
        ...normalizeHistory(a.history),
      }),
    )
    .sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : a.submittedAt > b.submittedAt ? -1 : 0))
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function normalizeHistory(raw: unknown): { history?: StatusChange[] } {
  if (!Array.isArray(raw)) return {}
  const history = raw
    .filter((h) => h && ISO_DATE.test(String(h.date)))
    .map((h): StatusChange => ({ status: normalizeStatus(h.status), date: String(h.date) }))
  return history.length ? { history } : {}
}

/**
 * Apply a status change and record it with today's date.
 */
export function withStatus(app: Application, status: Status, date: string): Application {
  if (app.status === status) return app
  // Applications saved before history existed: start from the submission.
  // Any status they reached since then has no known date, so it isn't invented.
  const base: StatusChange[] = app.history?.length
    ? app.history
    : [{ status: 'Submitted', date: app.submittedAt }]
  return { ...app, status, history: [...base, { status, date }] }
}

/** The latest status change after applying, if the current status came from one. */
export function lastStatusChange(app: Application): StatusChange | null {
  const h = app.history
  if (!h || h.length < 2) return null
  const last = h[h.length - 1]
  return last.status === app.status ? last : null
}

/** Change the date of the latest status change. */
export function withStatusDate(app: Application, date: string): Application {
  if (!app.history?.length || !ISO_DATE.test(date)) return app
  const history = app.history.slice()
  history[history.length - 1] = { ...history[history.length - 1], date }
  return { ...app, history }
}

export async function loadApplications(): Promise<Application[]> {
  const res = await fetch(API + q(), { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return normalizeApplications(await res.json())
}

/** Saves the full list to data/applications.json through the local dev server. */
export async function saveApplications(applications: Application[]): Promise<void> {
  const body: ApplicationsFile = { updatedAt: new Date().toISOString(), applications }
  const res = await fetch(API, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}

export async function loadDismissed(): Promise<Dismissed[]> {
  const res = await fetch(DISMISSED_API + q(), { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const json = (await res.json()) as DismissedFile
  return Array.isArray(json?.dismissed) ? json.dismissed.filter((d) => d && d.id) : []
}

export async function saveDismissed(dismissed: Dismissed[]): Promise<void> {
  const body: DismissedFile = { updatedAt: new Date().toISOString(), dismissed }
  const res = await fetch(DISMISSED_API, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}

/** Normalized link for matching the same posting across files. */
export function urlKey(url: string | undefined) {
  if (!url || url === '#') return ''
  return url.trim().toLowerCase().replace(/[?#].*$/, '').replace(/\/+$/, '')
}

/** Ids and links of jobs already handled (applied or dismissed), for hiding them in the Pipeline. */
export function handledKeys(applications: Application[], dismissed: Dismissed[]) {
  const ids = new Set<string>()
  const urls = new Set<string>()
  for (const x of [...applications, ...dismissed]) {
    ids.add(x.id)
    const u = urlKey(x.url)
    if (u) urls.add(u)
  }
  return (job: Job) => ids.has(job.id) || (urlKey(job.url) !== '' && urls.has(urlKey(job.url)))
}

export function newId(company: string, title: string) {
  const slug = `${company}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
  return `${slug}-${Date.now().toString(36)}`
}
