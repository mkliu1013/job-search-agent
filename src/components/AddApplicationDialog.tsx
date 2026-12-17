import { useEffect, useRef, useState, type FormEvent } from 'react'
import { newId } from '../applications'
import { CloseIcon } from '../icons'
import { STATUSES, type Application, type Status } from '../types'
import { todayIso } from '../ui'

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (application: Application) => void
}

const EMPTY = { company: '', title: '', url: '', submittedAt: '', status: 'Submitted' as Status, note: '' }

export function AddApplicationDialog({ open, onClose, onAdd }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      setForm({ ...EMPTY, submittedAt: todayIso() })
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    onAdd({
      id: newId(form.company, form.title),
      company: form.company.trim(),
      title: form.title.trim(),
      url: form.url.trim(),
      submittedAt: form.submittedAt || todayIso(),
      status: form.status,
      history:
        form.status === 'Submitted'
          ? [{ status: 'Submitted', date: form.submittedAt || todayIso() }]
          : [
              { status: 'Submitted', date: form.submittedAt || todayIso() },
              { status: form.status, date: todayIso() },
            ],
      ...(form.note.trim() ? { note: form.note.trim() } : {}),
    })
  }

  return (
    <dialog ref={ref} className="dialog" onClose={onClose} aria-labelledby="add-app-title">
      <form className="dialog-body" onSubmit={submit}>
        <div className="dialog-head">
          <h2 id="add-app-title">Add application</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="field-row">
          <label className="field">
            <span>Company</span>
            <input required autoFocus value={form.company} onChange={set('company')} />
          </label>
          <label className="field">
            <span>Job title</span>
            <input required value={form.title} onChange={set('title')} />
          </label>
        </div>

        <label className="field">
          <span>Job posting link</span>
          <input type="url" inputMode="url" placeholder="https://" value={form.url} onChange={set('url')} />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Submitted</span>
            <input type="date" required value={form.submittedAt} onChange={set('submittedAt')} />
          </label>
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={set('status')}>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="field">
          <span>
            Note <span className="field-optional">optional</span>
          </span>
          <textarea rows={2} value={form.note} onChange={set('note')} />
        </label>

        <div className="dialog-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Add
          </button>
        </div>
      </form>
    </dialog>
  )
}
