# Tailor: a resume for one job

Goal: a resume that puts the person's most relevant, **true** experience first for one specific job.

## The rule
**Reword, reorder and select — never make things up.** Every statement in a tailored resume must trace back to something the person actually did, as written in `experience.md` or `resume.pdf`. Rewording is fine when the meaning stays the same. If a requirement isn't backed by their experience, leave it out and list it as a gap instead.

## Inputs
- The job (from `data/pipeline.json`, including its `fit`).
- `profile/experience.md` (source of truth) and `profile/resume.pdf` (current format and length).

## Steps
1. From `experience.md`, pick the roles, projects and results that best support the job's requirements, starting with the `fit.matched` items.
2. Write the resume:
   - Keep the person's real titles, employers, dates and education exactly as written.
   - Reorder bullets so the most relevant come first; select, rephrase and tighten them to the job's language where it's accurate.
   - Mirror the posting's terms only where the experience truly matches (no keyword stuffing).
   - Keep the same length as `resume.pdf` (usually 1 page, 2 at most).
3. Save to `profile/resumes/<job-id>.pdf` (or `.docx` if the person prefers editable files).
4. Show the person a short list of what changed (each change should be a rewording, reorder or cut — nothing new) versus their base resume, and which `fit.gaps` the resume does **not** cover (so they're not surprised in an interview).

## Never
- Make up or exaggerate work, scope, outcomes or ownership the person didn't have (e.g. "led" when they contributed, "shipped" when it was prototyped).
- Add skills, tools, titles, metrics, employers or degrees that aren't in `experience.md`.
- Change dates or titles to look more senior.
- Hide employment gaps by altering dates.

If the job needs something the person lacks, say so plainly; suggest they address it in a cover note instead of the resume.
