import type { Job, Rto } from '../types'
import { FitDetails } from './FitDetails'
import {
  AlertIcon,
  ExternalIcon,
  ThumbsDownIcon,
  HybridIcon,
  OnsiteIcon,
  RemoteIcon,
  SalaryIcon,
} from '../icons'
import { initialOf, tintFor } from '../ui'

const RTO_ICON: Record<Rto, typeof RemoteIcon> = {
  Remote: RemoteIcon,
  Hybrid: HybridIcon,
  'On-site': OnsiteIcon,
}

function ScoreRing({ value }: { value: number }) {
  const r = 20
  const c = 2 * Math.PI * r
  return (
    <div className="score" role="img" aria-label={`Fit ${value}%`}>
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="score-track" cx="24" cy="24" r={r} />
        <circle
          className="score-fill"
          cx="24"
          cy="24"
          r={r}
          strokeDasharray={`${(c * value) / 100} ${c}`}
          transform="rotate(-90 24 24)"
        />
      </svg>
      <span aria-hidden="true">{value}</span>
    </div>
  )
}

interface JobCardProps {
  job: Job
  onApplied?: (job: Job) => void
  onDismiss?: (job: Job) => void
}

export function JobCard({ job, onApplied, onDismiss }: JobCardProps) {
  const RtoIcon = RTO_ICON[job.rto]
  const flags = [...(job.closed ? ['Posting closed'] : []), ...(job.flags ?? [])]
  return (
    <article className="job" aria-label={`${job.title} at ${job.company}`}>
      <div className="job-id">
        <div className={`monogram ${tintFor(job.company)}`} aria-hidden="true">
          {initialOf(job.company)}
        </div>
        <div className="job-head">
          <span className="job-company">{job.company}</span>
          <h2 className="job-title">{job.title}</h2>
          <div className="job-meta">
            <span className={`pill rto-${job.rto.toLowerCase()}`}>
              <RtoIcon />
              {job.rto}
            </span>
            <span className="pill pill-neutral">
              <SalaryIcon />
              {job.salary}
            </span>
            {flags.map((f) => (
              <span key={f} className="pill pill-flag">
                <AlertIcon size={13} />
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="job-desc">
        <p className={job.fit?.summary ? 'fit-summary' : undefined}>{job.fit?.summary || job.description}</p>
        <div className="job-desc-foot">
          {job.fit && <FitDetails fit={job.fit} company={job.company} />}
          <a href={job.url} target="_blank" rel="noopener noreferrer" className="show-more">
            View posting <ExternalIcon size={13} />
          </a>
        </div>
      </div>

      <ScoreRing value={job.relevance} />

      {(onApplied || onDismiss) && (
        <div className="job-actions">
          {onApplied && (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onApplied(job)}>
              Move to applications
            </button>
          )}
          {onDismiss && (
            <button
              type="button"
              className="icon-btn icon-btn-outline"
              onClick={() => onDismiss(job)}
              aria-label={`Not interested in ${job.title} at ${job.company}`}
              title="Not interested"
            >
              <ThumbsDownIcon size={16} />
            </button>
          )}
        </div>
      )}
    </article>
  )
}
