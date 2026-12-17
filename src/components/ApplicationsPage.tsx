import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CloseIcon, ExternalIcon, PlusIcon, SearchIcon } from '../icons'
import type { TrackerData } from '../store'
import { withStatus, withStatusDate } from '../applications'
import { STATUSES, type Application, type Status } from '../types'
import { initialOf, tintFor, todayIso } from '../ui'
import { AddApplicationDialog } from './AddApplicationDialog'
import { NoteEditor } from './NoteEditor'
import { Pagination } from './Pagination'
import { DatesCell } from './StatusDate'
import { StatusSelect } from './StatusSelect'

type Filter = 'All' | Status
const FILTERS: Filter[] = ['All', ...STATUSES]
/** 20 per page. For previewing with few rows, add ?pageSize=3 to the address. */
const PAGE_SIZE = (() => {
  const n = Number(new URLSearchParams(window.location.search).get('pageSize'))
  return Number.isInteger(n) && n >= 1 && n <= 100 ? n : 20
})()

/** Company name with the matched part highlighted. */
function Highlight({ text, query }: { text: string; query: string }) {
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <mark className="match">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  )
}

export function ApplicationsPage({ data }: { data: TrackerData }) {
  const { applications: apps, load, saveError, setApplications } = data
  const [filter, setFilter] = useState<Filter>('All')
  const [adding, setAdding] = useState(false)
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const listTop = useRef<HTMLDivElement>(null)

  const persist = (next: Application[]) => setApplications(() => next)

  const q = query.trim()
  const searched = useMemo(
    () => (q ? apps.filter((a) => a.company.toLowerCase().includes(q.toLowerCase())) : apps),
    [apps, q],
  )

  // Counts follow the search, so search + status combine.
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: searched.length, Submitted: 0, Interviewing: 0, Offer: 0, Rejected: 0, Withdrawn: 0 }
    for (const a of searched) c[a.status]++
    return c
  }, [searched])

  const visible = filter === 'All' ? searched : searched.filter((a) => a.status === filter)
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageRows = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  // Back to page 1 when the filter or search changes.
  useEffect(() => setPage(1), [filter, q])

  const closeNote = useCallback(() => setEditingId(null), [])

  const saveNote = (id: string, note: string) => {
    persist(apps.map((x) => (x.id === id ? { ...x, note: note || undefined } : x)))
    setEditingId(null)
  }

  const goToPage = (p: number) => {
    setPage(Math.max(1, Math.min(p, pageCount)))
    listTop.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  return (
    <main id="applications" className="container page">
      <div className="page-head">
        <div className="page-title">
          <h1>Applications</h1>
          {load === 'ready' && <span className="count">{apps.length}</span>}
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setAdding(true)} disabled={load !== 'ready'}>
          <PlusIcon size={16} />
          Add application
        </button>
      </div>

      <div ref={listTop} className="toolbar">
        <div className="search">
          <label htmlFor="company-search" className="sr-only">
            Search by company
          </label>
          <SearchIcon size={16} className="search-icon" />
          <input
            id="company-search"
            type="search"
            placeholder="Search company"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <CloseIcon size={14} />
            </button>
          )}
        </div>

        <div role="group" aria-label="Filter by status" className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className="filter"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
            <span className="filter-count">{counts[f]}</span>
          </button>
        ))}
        </div>
      </div>

      {saveError && (
        <p className="alert" role="alert">
          Couldn’t save — is <code>npm run dev</code> still running?
        </p>
      )}

      <section aria-label="Submitted applications" className="table">
        <div className="table-head" aria-hidden="true">
          <span className="col-role">Role</span>
          <span className="col-status">Status</span>
          <span className="col-dates">Dates</span>
          <span className="col-note">Note</span>
          <span className="col-actions" />
        </div>

        {load === 'loading' && <div className="table-row skeleton-row" aria-busy="true" />}
        {load === 'error' && <p className="empty">Couldn’t load applications.</p>}

        {load === 'ready' &&
          pageRows.map((a) => (
            <div key={a.id} className="table-row">
              <div className="col-role role">
                <div className={`monogram monogram-sm ${tintFor(a.company)}`} aria-hidden="true">
                  {initialOf(a.company)}
                </div>
                <div className="role-text">
                  <span className="job-company">
                    <Highlight text={a.company} query={q} />
                  </span>
                  <span className="role-title">{a.title}</span>
                </div>
              </div>

              <div className="col-status">
                <StatusSelect
                  id={`status-${a.id}`}
                  label={`Status for ${a.company}`}
                  value={a.status}
                  onChange={(status) => persist(apps.map((x) => (x.id === a.id ? withStatus(x, status, todayIso()) : x)))}
                />
              </div>

              <div className="col-dates">
                <DatesCell
                  app={a}
                  onChangeDate={(date) => persist(apps.map((x) => (x.id === a.id ? withStatusDate(x, date) : x)))}
                />
              </div>

              <div className="col-note">
                {a.note ? (
                  <button
                    type="button"
                    className="note-preview"
                    onClick={() => setEditingId(a.id)}
                    title={a.note}
                    aria-label={`Note for ${a.company}: ${a.note}. Edit note`}
                    aria-expanded={editingId === a.id}
                  >
                    {a.note}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline btn-xs"
                    onClick={() => setEditingId(a.id)}
                    aria-label={`Add note for ${a.company}`}
                    aria-expanded={editingId === a.id}
                  >
                    <PlusIcon size={14} />
                    Add note
                  </button>
                )}
                {editingId === a.id && (
                  <NoteEditor
                    id={`note-${a.id}`}
                    label={`Note for ${a.company}`}
                    initial={a.note ?? ''}
                    onSave={(note) => saveNote(a.id, note)}
                    onCancel={closeNote}
                  />
                )}
              </div>

              <div className="col-actions">
                {a.url ? (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn icon-btn-outline"
                    aria-label={`Open ${a.company} job posting`}
                    title="Open job posting"
                  >
                    <ExternalIcon size={16} />
                  </a>
                ) : (
                  <span className="icon-btn-spacer" />
                )}
              </div>

            </div>
          ))}

        {load === 'ready' && visible.length === 0 && (
          <p className="empty">{q ? `No companies match “${q}”.` : 'Nothing here yet.'}</p>
        )}

        {load === 'ready' && visible.length > PAGE_SIZE && (
          <Pagination
            page={currentPage}
            pageCount={pageCount}
            total={visible.length}
            pageSize={PAGE_SIZE}
            onChange={goToPage}
          />
        )}
      </section>

      <AddApplicationDialog
        open={adding}
        onClose={() => setAdding(false)}
        onAdd={(app) => {
          persist([app, ...apps])
          setFilter('All')
          setQuery('')
          setPage(1)
          setAdding(false)
        }}
      />
    </main>
  )
}
