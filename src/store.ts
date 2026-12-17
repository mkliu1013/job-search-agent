import { useCallback, useEffect, useRef, useState } from 'react'
import { isDemo, loadApplications, loadDismissed, normalizeApplications, saveApplications, saveDismissed } from './applications'
import type { Application, Dismissed } from './types'

export type LoadState = 'loading' | 'error' | 'ready'

/**
 * Shared Applications + Dismissed state for both tabs.
 * Every change is saved to data/*.json through the local dev server,
 * except in demo mode, where changes stay in memory until reload.
 */
export function useTrackerData() {
  const [applications, setApplicationsState] = useState<Application[]>([])
  const [dismissed, setDismissedState] = useState<Dismissed[]>([])
  const [load, setLoad] = useState<LoadState>('loading')
  const [saveError, setSaveError] = useState(false)

  // Keep the latest values for callbacks fired later (e.g. Undo).
  const appsRef = useRef(applications)
  const dismissedRef = useRef(dismissed)
  appsRef.current = applications
  dismissedRef.current = dismissed

  useEffect(() => {
    Promise.all([loadApplications(), loadDismissed()])
      .then(([apps, dis]) => {
        setApplicationsState(apps)
        setDismissedState(dis)
        setLoad('ready')
      })
      .catch(() => setLoad('error'))
  }, [])

  const report = (save: () => Promise<void>) => {
    if (isDemo()) return
    save() .then(() => setSaveError(false)).catch(() => setSaveError(true))
  }

  const setApplications = useCallback((update: (prev: Application[]) => Application[]) => {
    const next = normalizeApplications(update(appsRef.current))
    appsRef.current = next
    setApplicationsState(next)
    report(() => saveApplications(next))
  }, [])

  const setDismissed = useCallback((update: (prev: Dismissed[]) => Dismissed[]) => {
    const next = update(dismissedRef.current)
    dismissedRef.current = next
    setDismissedState(next)
    report(() => saveDismissed(next))
  }, [])

  return { applications, dismissed, load, saveError, setApplications, setDismissed }
}

export type TrackerData = ReturnType<typeof useTrackerData>
