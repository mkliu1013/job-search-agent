import { useEffect, useMemo, useState } from 'react'
import { handledKeys } from '../applications'
import { loadPipeline } from '../data'
import { SortIcon } from '../icons'
import type { TrackerData } from '../store'
import type { Job } from '../types'
import { todayIso } from '../ui'
import { JobCard } from './JobCard'
import type { ToastMessage } from './Toast'

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; jobs: Job[] }

interface Props {
  data: TrackerData
  showToast: (t: Omit<ToastMessage, 'id'>) => void
  goTo: (tab: 'applications') => void
}

export function PipelinePage({ data, showToast, goTo }: Props) {
  const [state, setState] = useState<State>({ status: 'loading' })
  const { applications, dismissed, load, saveError, setApplications, setDismissed } = data

  useEffect(() => {
    loadPipeline()
      .then((jobs) => setState({ status: 'ready', jobs }))
      .catch(() => setState({ status: 'error' }))
  }, [])

  const visible = useMemo(() => {
    if (state.status !== 'ready') return []
    const isHandled = handledKeys(applications, dismissed)
    return state.jobs.filter((j) => !isHandled(j))
  }, [state, applications, dismissed])

  // If saved data can't load, still show jobs, just without actions.
  const ready = state.status === 'ready' && load !== 'loading'
  // In ?demo, actions work on in-memory sample data and are never saved.
  const canAct = load === 'ready'

  const applied = (job: Job) => {
    setApplications((prev) => [
      {
        id: job.id,
        company: job.company,
        title: job.title,
        url: job.url === '#' ? '' : job.url,
        submittedAt: todayIso(),
        status: 'Submitted',
        history: [{ status: 'Submitted', date: todayIso() }],
      },
      ...prev.filter((a) => a.id !== job.id),
    ])
    showToast({
      text: 'Moved to applications',
      action: { label: 'View', onClick: () => goTo('applications') },
      onUndo: () => setApplications((prev) => prev.filter((a) => a.id !== job.id)),
    })
  }

  const dismiss = (job: Job) => {
    setDismissed((prev) => [
      ...prev.filter((d) => d.id !== job.id),
      { id: job.id, url: job.url === '#' ? '' : job.url, company: job.company, title: job.title, dismissedAt: todayIso() },
    ])
    showToast({
      text: 'Hidden from pipeline',
      onUndo: () => setDismissed((prev) => prev.filter((d) => d.id !== job.id)),
    })
  }

  return (
    <main id="pipeline" className="container page">
      <div className="page-head">
        <div className="page-title">
          <h1>Pipeline</h1>
          {ready && <span className="count">{visible.length}</span>}
        </div>
        <button type="button" className="btn btn-secondary">
          <SortIcon size={16} />
          Most relevant
        </button>
      </div>

      {saveError && (
        <p className="alert" role="alert">
          Couldn’t save — is <code>npm run dev</code> still running?
        </p>
      )}

      {!ready && state.status !== 'error' && (
        <div className="list" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="job skeleton" />
          ))}
        </div>
      )}

      {state.status === 'error' && <p className="empty">Couldn’t load the pipeline.</p>}

      {ready &&
        (visible.length === 0 ? (
          <p className="empty">{state.jobs.length === 0 ? 'No jobs yet.' : 'All caught up.'}</p>
        ) : (
          <div className="list">
            {visible.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onApplied={canAct ? applied : undefined}
                onDismiss={canAct ? dismiss : undefined}
              />
            ))}
          </div>
        ))}
    </main>
  )
}
