import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

interface Props {
  id: string
  label: string
  initial: string
  onSave: (note: string) => void
  onCancel: () => void
}

/** Note editor in a small pop-up. Enter = new line; ⌘/Ctrl + Enter = save; Esc or click outside = cancel. */
export function NoteEditor({ id, label, initial, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(initial)
  const ref = useRef<HTMLTextAreaElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  // Click outside closes without saving, like Cancel.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) onCancel()
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [onCancel])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.focus()
    el.setSelectionRange(el.value.length, el.value.length)
  }, [])

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onCancel()
    } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      onSave(draft.trim())
    }
  }

  return (
    <div ref={boxRef} className="note-popover" role="dialog" aria-label={label}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        ref={ref}
        rows={4}
        placeholder="Add a note"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="note-actions">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onSave(draft.trim())}>
          Save note
        </button>
      </div>
    </div>
  )
}
