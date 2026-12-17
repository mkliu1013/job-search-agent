import { useEffect, useRef, useState } from 'react'
import { CheckIcon, ChevronDownIcon, CloseIcon } from '../icons'
import type { Job } from '../types'

type Fit = NonNullable<Job['fit']>

/** "4 match · 1 partial · 1 gap" button that opens the lists in a pop-up. */
export function FitDetails({ fit, company }: { fit: Fit; company: string }) {
  const matched = fit.matched ?? []
  const partial = fit.partial ?? []
  const gaps = fit.gaps ?? []
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!matched.length && !partial.length && !gaps.length) return null

  return (
    <div className="fit" ref={boxRef}>
      <button
        type="button"
        className="fit-counts"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Fit for ${company}: ${matched.length} match, ${partial.length} partial, ${gaps.length} gap. Show details`}
      >
        <span className="fit-count"><span className="dot dot-match" />{matched.length} match</span>
        {partial.length > 0 && <span className="fit-count"><span className="dot dot-partial" />{partial.length} partial</span>}
        {gaps.length > 0 && <span className="fit-count"><span className="dot dot-gap" />{gaps.length} {gaps.length === 1 ? 'gap' : 'gaps'}</span>}
        <ChevronDownIcon size={13} />
      </button>

      {open && (
        <div className="fit-popover" role="dialog" aria-label={`Fit details for ${company}`}>
          {matched.length > 0 && (
            <section>
              <h3 className="fit-heading fit-heading-match">You match</h3>
              <ul>
                {matched.map((m) => (
                  <li key={m}><CheckIcon size={14} className="fit-icon fit-icon-match" />{m}</li>
                ))}
              </ul>
            </section>
          )}
          {partial.length > 0 && (
            <section>
              <h3 className="fit-heading fit-heading-partial">Partly</h3>
              <ul>
                {partial.map((m) => (
                  <li key={m}><span className="fit-dash" aria-hidden="true" />{m}</li>
                ))}
              </ul>
            </section>
          )}
          {gaps.length > 0 && (
            <section>
              <h3 className="fit-heading">Gaps</h3>
              <ul>
                {gaps.map((m) => (
                  <li key={m}><CloseIcon size={14} className="fit-icon fit-icon-gap" />{m}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
