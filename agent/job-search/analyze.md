# Analyze: score fit against the profile

Goal: tell the person, honestly, how well a job matches their real experience.

## Inputs
- The posting (its full text, not just the summary).
- `profile/experience.md` and `profile/preferences.json`.

## Steps
1. List the posting's requirements: must-haves first, then nice-to-haves. Merge duplicates; keep each short (under 8 words).
2. For each requirement, look for evidence in `experience.md`:
   - **Match** — clear evidence (a role, project or result shows it).
   - **Partial** — related but not the same (adjacent domain, fewer years).
   - **Gap** — no evidence. Don't stretch; a gap is useful information.
3. Score `relevance` from 0 to 100:
   - Start from the share of must-haves matched (partials count half), weighted about 70%.
   - Nice-to-haves about 20%.
   - Preferences (work setup, salary, location, industry) about 10%.
   - Cap at 60 if any must-have is a clear gap.
4. Write `fit.summary`: 1–2 plain sentences on why this job is (or isn't quite) a fit, citing specific evidence from `experience.md` — a project, result or skill. No generic praise.
5. **Stretch roles** (seniority listed in `preferences.seniorityRules`, such as Staff or Lead): only keep the job if the person meets a meaningful share of the must-haves (roughly half or more, counting partials as half). The summary must say why they're a credible candidate *and* name the main gap, e.g. "Staff-level scope is a stretch, but you've owned 0→1 financing work and set roadmap direction for affordability; the gap is leading a design team."
6. Write the result onto the job in `data/pipeline.json`:

```json
"relevance": 82,
"fit": {
  "summary": "Your Sell My Car redesign (+37% start conversion) and affordability experiments map directly to this growth role's funnel focus.",
  "matched": ["Consumer growth experiments", "Funnel analysis", "Cross-platform (web + native)"],
  "partial": ["Payments domain"],
  "gaps": ["Native iOS shipping"]
},
"flags": ["Base pay not listed"]
```

Keep 3–6 items per list, most important first. `keywords` (up to 3 short reasons it's a good match) may still be filled for older app versions.

## Never
- Claim a match without evidence in `experience.md`.
- Inflate scores to make the list look better.
