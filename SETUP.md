# Setup

You'll need a Mac, Windows or Linux computer with [Node.js](https://nodejs.org) 20 or newer, and an AI assistant that can read and write files on your computer (for example Claude with access to this folder).

## 1. Get the code

```bash
git clone <this repo's URL> job-search-agent
cd job-search-agent
npm install
```

## 2. Create your profile

```bash
cp profile/experience.example.md profile/experience.md
cp profile/preferences.example.json profile/preferences.json
cp profile/answers.example.json profile/answers.json
```

Then:

- **`profile/experience.md`** — your full work history with results. Be thorough: the agent uses nothing else.
- **`profile/preferences.json`** — titles, locations, work setup, salary floor, what to skip.
- **`profile/answers.json`** — contact details and common form answers. Leave anything blank that you'd rather answer each time.
- Put your current resume at **`profile/resume.pdf`**.

These files are git-ignored, so they never leave your computer through git.

## 3. Open the tracker

```bash
npm run dev
```

Open **http://localhost:5173**. Keep the terminal running while you use it; that's what saves your changes. Press `Ctrl + C` to stop.

Want to look around first? Open **http://localhost:5173/?demo** to see both tabs with sample data. Click around freely; nothing is saved, and your own files aren't touched. Look for the "Sample data" badge to know which mode you're in.

## 4. Connect your AI assistant

Give your assistant access to this folder and point it at [`agent/job-search/SKILL.md`](agent/job-search/SKILL.md). Then ask things like:

- "Find new jobs for me."
- "Analyze the jobs in my pipeline."
- "Tailor my resume for the Northwind Labs role."
- "Help me apply to the Northwind Labs role."

**Claude Code:** to load the instructions automatically as a skill, copy the folder into the project's skills folder:

```bash
mkdir -p .claude/skills
cp -R agent/job-search .claude/skills/job-search
```

**Daily search:** if your assistant supports scheduled tasks, schedule "Find new jobs for me" each morning. Because your files are on your computer, it can only run while your computer is on and the assistant can reach this folder.

## Updating

```bash
git pull
npm install
```

Your `profile/` and `data/` files aren't touched by updates.
