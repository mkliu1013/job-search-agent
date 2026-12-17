import { ChevronDownIcon } from '../icons'

interface Props {
  page: number
  pageCount: number
  total: number
  pageSize: number
  onChange: (page: number) => void
}

/** Page numbers to show, with null for a gap: 1 … 4 5 6 … 12 */
function pageItems(page: number, count: number): (number | null)[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  const items: (number | null)[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(count - 1, page + 1)
  if (start > 2) items.push(null)
  for (let i = start; i <= end; i++) items.push(i)
  if (end < count - 1) items.push(null)
  items.push(count)
  return items
}

export function Pagination({ page, pageCount, total, pageSize, onChange }: Props) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <nav className="pagination" aria-label="Pages">
      <span className="pagination-range">
        {from}–{to} of {total}
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="icon-btn icon-btn-outline page-btn"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronDownIcon size={16} className="chevron-left" />
        </button>
        {pageItems(page, pageCount).map((p, i) =>
          p === null ? (
            <span key={`gap-${i}`} className="page-gap" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className="page-btn page-num"
              aria-current={p === page ? 'page' : undefined}
              aria-label={`Page ${p}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          ),
        )}
        <button
          type="button"
          className="icon-btn icon-btn-outline page-btn"
          onClick={() => onChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next page"
        >
          <ChevronDownIcon size={16} className="chevron-right" />
        </button>
      </div>
    </nav>
  )
}
