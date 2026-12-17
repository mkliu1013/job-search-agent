export type Rto = 'Remote' | 'Hybrid' | 'On-site'

/** One job opportunity in the Pipeline. Matches schema/job.schema.json. */
export interface Job {
  id: string
  company: string
  title: string
  url: string
  description: string
  /** 0–100. Higher = better match. Pipeline is sorted by this, descending. */
  relevance: number
  /** Display string, e.g. "$185k – $220k". */
  salary: string
  rto: Rto
  /** Why it's a good match. Up to 3; extras are ignored. */
  keywords: string[]
  /** Requirements vs profile, from the agent's analysis. */
  fit?: { summary?: string; matched?: string[]; partial?: string[]; gaps?: string[] }
  /** Things to know before applying, e.g. "On-site, ~62 mi from home". */
  flags?: string[]
  /** The posting no longer accepts applications. */
  closed?: boolean
  /** Optional provenance from the AI agent that found it. */
  source?: string
  fetchedAt?: string
}

export interface PipelineFile {
  updatedAt?: string
  jobs: Job[]
}

export const STATUSES = ['Submitted', 'Interviewing', 'Offer', 'Rejected', 'Withdrawn'] as const
export type Status = (typeof STATUSES)[number]

/** One status change. */
export interface StatusChange {
  status: Status
  /** YYYY-MM-DD */
  date: string
}

/** One submitted application. Matches schema/application.schema.json. */
export interface Application {
  id: string
  company: string
  title: string
  /** Link to the original job posting. */
  url: string
  /** Date submitted, YYYY-MM-DD. */
  submittedAt: string
  status: Status
  /** Free-text note, e.g. "Rejected because the role has been filled." */
  note?: string
  /** Every status change, oldest first. The last entry is the current status. */
  history?: StatusChange[]
}

export interface ApplicationsFile {
  updatedAt?: string
  applications: Application[]
}

/** A Pipeline job you marked "Not interested". Kept so it stays hidden and agents can skip it. */
export interface Dismissed {
  id: string
  url: string
  company: string
  title: string
  /** YYYY-MM-DD */
  dismissedAt: string
}

export interface DismissedFile {
  updatedAt?: string
  dismissed: Dismissed[]
}
