import { useCallback, useEffect, useState } from 'react'
import { ApplicationsPage } from './components/ApplicationsPage'
import { PipelinePage } from './components/PipelinePage'
import { Toast, type ToastMessage } from './components/Toast'
import { LogoIcon } from './icons'
import { useTrackerData } from './store'
import { isDemo } from './applications'

const TABS = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'applications', label: 'Applications' },
] as const

type TabId = (typeof TABS)[number]['id']

function tabFromHash(): TabId {
  const h = window.location.hash.replace('#', '')
  return TABS.some((t) => t.id === h) ? (h as TabId) : 'pipeline'
}

let toastSeq = 0

export default function App() {
  const [tab, setTab] = useState<TabId>(tabFromHash)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const data = useTrackerData()

  useEffect(() => {
    const onHash = () => setTab(tabFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const showToast = useCallback((t: Omit<ToastMessage, 'id'>) => setToast({ ...t, id: ++toastSeq }), [])
  const clearToast = useCallback(() => setToast(null), [])
  const goTo = useCallback((id: TabId) => {
    window.location.hash = id
  }, [])

  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <div className="brand-mark">
              <LogoIcon size={16} />
            </div>
            <span>Job Tracker</span>
            {isDemo() && <span className="demo-badge" title="Sample data. Changes aren't saved.">Sample data</span>}
          </div>
          <nav aria-label="Sections" className="tabs">
            {TABS.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="tab" aria-current={tab === t.id ? 'page' : undefined}>
                {t.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {tab === 'pipeline' ? (
        <PipelinePage data={data} showToast={showToast} goTo={goTo} />
      ) : (
        <ApplicationsPage data={data} />
      )}

      <Toast toast={toast} onDone={clearToast} />
    </div>
  )
}
