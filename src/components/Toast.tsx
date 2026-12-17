import { useEffect } from 'react'

export interface ToastMessage {
  id: number
  text: string
  /** Optional link-style action, e.g. "View". */
  action?: { label: string; onClick: () => void }
  onUndo?: () => void
}

interface Props {
  toast: ToastMessage | null
  onDone: () => void
  /** ms before it disappears */
  duration?: number
}

export function Toast({ toast, onDone, duration = 6000 }: Props) {
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(onDone, duration)
    return () => window.clearTimeout(t)
  }, [toast, onDone, duration])

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className="toast">
          <span>{toast.text}</span>
          {toast.action && (
            <button
              type="button"
              className="toast-btn"
              onClick={() => {
                toast.action!.onClick()
                onDone()
              }}
            >
              {toast.action.label}
            </button>
          )}
          {toast.onUndo && (
            <button
              type="button"
              className="toast-btn"
              onClick={() => {
                toast.onUndo!()
                onDone()
              }}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  )
}
