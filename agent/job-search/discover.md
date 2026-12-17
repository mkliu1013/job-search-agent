# Discover: find new jobs

Goal: add a handful of relevant, new jobs to `data/pipeline.json` for the person to review.

## Inputs
- `profile/preferences.json` — titles, seniority, locations, work setup, salary floor, industries and companies to prefer or avoid, must-haves, deal-breakers, sources, `maxNewJobsPerDay`.
- `data/pipeline.json`, `data/applications.json`, `data/dismissed.json` — to avoid duplicates.

## Steps
1. Search the sources in `preferences.sources` (for example a job-board connector such as Indeed, or company career pages) for each title and location combination.
2. For each result, open the posting and read it. Drop it if:
   - it no longer accepts applications;
   - its `id` or normalized `url` (lowercase, no query string or trailing slash) is already in pipeline, applications or dismissed;
   - it hits a deal-breaker, an avoided company or industry, or a work setup not in `workSetup`;
   - it is on-site or hybrid (treated the same) and the office is outside `workSetupRules.onSiteOrHybridCounties` in `onSiteOrHybridState` — look up the office city's county if you're unsure. Remote roles are fine anywhere in the allowed country. If a role offers several offices, keep it when any one qualifies;
   - its **base** pay tops out below `salaryFloor`. Use base salary only when `salaryFloor.basis` is `"base"`: ignore bonus, equity, RSUs and commission, and don't count "OTE" or "total compensation" as base. Keep the job if base pay isn't stated, and flag it.
   - its seniority is listed in `seniorityRules` and the person's experience doesn't meet a meaningful share of the must-haves (see [analyze.md](analyze.md)).
3. Score what's left with [analyze.md](analyze.md), and add `flags` (below).
4. Keep the best `maxNewJobsPerDay` and merge them into `data/pipeline.json` by `id`. Never remove or rewrite existing entries.

## Each job you add
Follow `schema/job.schema.json`:
- `id`: stable, `<company>-<role>` in kebab-case (add a short suffix if it clashes).
- `company`, `title`, `url` (the original posting), `description` (2–3 sentence plain-text summary in your own words).
- `salary`: display range such as `"$150k – $180k"`, or `"—"` if not stated.
- `rto`: `Remote`, `Hybrid` or `On-site`.
- `relevance`, `fit` (including `fit.summary`): from [analyze.md](analyze.md).
- `flags`: short notes the person should see before applying. Add one when:
  - the role is on-site or hybrid and the office is more than `workSetupRules.flagIfOnSiteOrHybridMilesOver` miles from `home` (straight-line distance from `home.lat`/`home.lng`), e.g. `"Hybrid, ~68 mi from home"`;
  - base pay isn't stated, or only total compensation is: `"Base pay not listed"`;
  - `profile/answers.json` says the person requires sponsorship and the posting doesn't confirm it: `"Sponsorship unconfirmed"` (or `"No sponsorship"` if it says so — then drop the job);
  - anything else a reasonable person would want to know first (relocation required, contract role, heavy travel).
- `source`: where you found it; `fetchedAt`: now, ISO 8601.

Update the file's top-level `updatedAt`.

## Finish
Report how many jobs you looked at, how many you added, and the top three by relevance.
