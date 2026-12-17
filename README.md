# Job Search Agent

![Pipeline: jobs the agent found, scored against your experience, with flags to check first](docs/pipeline.png)

A personal job tracker with an AI agent that does the legwork. The agent finds jobs, scores how well they fit your real experience, tailors your resume for each one, and fills in applications, stopping before Submit so you stay in control. Everything runs on your own computer, and your data never leaves it unless you choose.

- **Pipeline** — jobs the agent found, sorted by fit. Each shows why it fits your experience, what you match and where the gaps are, plus flags to check first (long commute, base pay not listed, sponsorship). Move one to Applications when you apply, or mark it Not interested.
- **Applications** — everything you've applied to: search by company, filter and change status (each change is dated), and keep a short note on each.

## How it fits together

```
profile/   you          experience, preferences, standard answers   (git-ignored)
agent/     the agent    step-by-step instructions any AI can follow
data/      both         pipeline, applications, dismissed           (git-ignored)
src/       the app      the tracker you review everything in
```

The app is the review screen; the agent is an AI assistant (Claude, or another that can read and write files) following the instructions in [`agent/job-search/`](agent/job-search/SKILL.md):

1. **Discover** — search job sources using your preferences; skip what you've applied to or passed on.
2. **Analyze** — compare each job's requirements with your experience: score, matches, gaps.
3. **Tailor** — a resume for one job, drawn only from your real experience.
4. **Apply** — fill the form with your standard answers, **stop before Submit**, then record it once you've submitted.

## Get started

See **[SETUP.md](SETUP.md)**. In short:

```bash
npm install
cp profile/experience.example.md profile/experience.md      # then fill these in
cp profile/preferences.example.json profile/preferences.json
cp profile/answers.example.json profile/answers.json
npm run dev                                                 # open http://localhost:5173
```

Just looking? Run `npm install && npm run dev` and open **http://localhost:5173/?demo** to try it with sample data. Click around freely; nothing is saved.

## Privacy

Your profile, resumes and job search data live in `profile/` and `data/`, which are git-ignored. If you fork or push this repo, they stay on your computer. Only the `*.example.*` templates are shared.

## What it won't do

- **Submit for you.** It fills in forms and stops; you review and click Submit.
- **Make things up.** Tailored resumes and answers only reword, reorder and select from your own experience.
- **Run in the cloud.** It runs on your computer, so scheduled searches only happen while it's on.
- **Get past logins or CAPTCHAs.** You sign in yourself; it won't work around a site's checks.

<details>
<summary>Applications tab</summary>

![Applications: search by company, filter by status, dated status changes and notes](docs/applications.png)

</details>

## Use responsibly

- The agent only uses what's in your profile: it rephrases and reorders, but never invents experience.
- You review and submit every application yourself. You're responsible for what you send.
- Follow each job site's terms. Some don't allow automated applications; apply to those by hand.

## Project structure

```
agent/job-search/        SKILL.md + discover, analyze, tailor, apply instructions
profile/                 *.example.* templates (your real files are git-ignored)
data/                    *.example.json samples (your real files are git-ignored)
schema/                  data formats: job.schema.json, application.schema.json
docs/                    screenshots for this README
src/                     React + TypeScript app (Vite)
vite.config.ts           local-only API that reads and saves files in data/
```

## License

[MIT](LICENSE)
