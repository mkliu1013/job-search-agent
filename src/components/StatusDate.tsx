import { useEffect, useRef, useState } from 'react'
import { lastStatusChange } from '../applications'
import type { Application } from '../types'
import { formatDate, formatShortDate, timeAgo, todayIso } from '../ui'

interface Props {
  app: Application
  onChangeDate: (date: string) => void
}

/**
 * Dates cell. Labels share one width so both dates line up:
 *   Applied  Dec 1
 *   Updated  Dec 7      ← click to correct; hover shows the full history
 * Before any status change, the second line shows how long ago you applied, under "Applied".
 */
export function DatesCell({ app, onChangeDate }: Props) {
  const change = lastStatusChange(app)
  const [editing, setEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const history = (app.history ?? []).map((h) => `${h.status} ${formatShortDate(h.date)}`).join('  →  ')

  return (
    <div className="dates">
      <span className="dates-label">Applied</span>
      <span className="dates-value">{formatShortDate(app.submittedAt)}</span>

      {change ? (
        <>
          <span className="dates-label">Updated</span>
          {editing ? (
            <>
              <label htmlFor={`status-date-${app.id}`} className="sr-only">
                Date {app.company} moved to {app.status}
              </label>
              <input
                id={`status-date-${app.id}`}
                ref={inputRef}
                type="date"
                className="dates-input"
                defaultValue={change.date}
                min={app.submittedAt}
                max={todayIso()}
                onChange={(e) => e.target.value && onChangeDate(e.target.value)}
                onBlur={() => setEditing(false)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === 'Escape') && setEditing(false)}
              />
            </>
          ) : (
            <button
              type="button"
              className="dates-value dates-edit"
              onClick={() => setEditing(true)}
              title={history}
              aria-label={`${app.status} on ${formatDate(change.date)}. Change date`}
            >
              {formatShortDate(change.date)}
            </button>
          )}
        </>
      ) : (
        <span className="dates-sub">{timeAgo(app.submittedAt)}</span>
      )}
    </div>
  )
}
