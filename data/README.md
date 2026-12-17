# Data

Your job search data. These files are git-ignored: they stay on your computer.

| File | Written by | What it holds |
| --- | --- | --- |
| `pipeline.json` | the agent | Jobs found for you to review (Pipeline tab). The app only reads it. |
| `applications.json` | the app (and the agent when it records an application) | Roles you've applied to, with status history and notes (Applications tab). |
| `dismissed.json` | the app | Jobs you marked "Not interested", so they stay hidden. |

Add `?demo` to the address (http://localhost:5173/?demo) to preview the Pipeline with the sample jobs, view-only. Missing files are fine: the app starts empty and creates `applications.json` and `dismissed.json` when you first use it.

To try the app with sample data:

```bash
cp data/pipeline.example.json data/pipeline.json
cp data/applications.example.json data/applications.json
```

Formats: [`schema/job.schema.json`](../schema/job.schema.json) and [`schema/application.schema.json`](../schema/application.schema.json).
