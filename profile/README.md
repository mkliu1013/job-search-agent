# Profile

Everything about **you** lives here. Your real files are git-ignored, so they stay on your computer and are never uploaded. Only the `*.example.*` templates are part of the repo.

| Copy this template | To this file (git-ignored) | What it's for |
| --- | --- | --- |
| `experience.example.md` | `experience.md` | Your full work history and results. The agent scores fit and tailors resumes **only** from this. |
| `preferences.example.json` | `preferences.json` | What to search for: titles, locations, work setup, salary floor, what to skip. |
| `answers.example.json` | `answers.json` | Standard answers for application forms (contact, links, work authorization). |
| — | `resume.pdf` | Your current resume, used as the starting point for tailored versions. |

```bash
cp profile/experience.example.md profile/experience.md
cp profile/preferences.example.json profile/preferences.json
cp profile/answers.example.json profile/answers.json
```

Tailored resumes are saved to `profile/resumes/<job-id>.pdf` (also git-ignored).
