import { ChevronDownIcon } from '../icons'
import { STATUSES, type Status } from '../types'

export function statusClass(status: Status) {
  return `status-${status.toLowerCase()}`
}

interface Props {
  id: string
  value: Status
  onChange: (value: Status) => void
  label?: string
}

/** Status pill that is also a dropdown. */
export function StatusSelect({ id, value, onChange, label = 'Status' }: Props) {
  return (
    <div className={`status-select ${statusClass(value)}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as Status)}>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <ChevronDownIcon size={14} className="status-chevron" />
    </div>
  )
}
