# Apply: fill the application, stop before Submit, then record

Goal: save the person time on forms while they stay in control of what gets sent.

## Before you start
- Check `preferences.applyMode`:
  - `fill-and-review` (default) — fill the form as below and stop before Submit.
  - `materials-only` — don't open the form; prepare the resume and a list of answers for the person to paste.
- Check the job's `flags` and make sure the person has seen them (for example a long on-site commute or unconfirmed sponsorship).
- Ask which job, and confirm the resume to use (a tailored one from `profile/resumes/` or `profile/resume.pdf`).
- Read `profile/answers.json`. Blank fields are questions for the person, not guesses.

## Fill
1. Open the job's `url` in the person's browser.
2. If the site asks to sign in, create an account, accept terms, or solve a CAPTCHA, stop and hand it to the person.
3. If the site's terms forbid automated applications, or it's a site you can't use (for example one that blocks automation), stop and tell the person; they can apply by hand.
4. Fill fields from `answers.json`; upload the chosen resume.
5. For open-ended questions ("Why this company?"), draft an answer from `experience.md` and the posting, and show it to the person for approval before entering it.
6. Leave voluntary self-identification questions as set in `answers.json` (default: decline).

## Stop before Submit
- **Do not click** Submit, Apply, Send or any final button.
- Show the person a summary: every field and its value, the file uploaded, anything left blank, anything you were unsure of.
- They review the form and submit it themselves.

## Record (after they confirm they submitted)
Append to `data/applications.json` (format: `schema/application.schema.json`):

```json
{
  "id": "<the pipeline job id>",
  "company": "…",
  "title": "…",
  "url": "<original posting>",
  "submittedAt": "<today, YYYY-MM-DD>",
  "status": "Submitted",
  "history": [{ "status": "Submitted", "date": "<today>" }],
  "note": "Resume: profile/resumes/<job-id>.pdf"
}
```

Reusing the pipeline `id` hides the job from the Pipeline automatically. If the person later says they didn't submit, remove the entry.
