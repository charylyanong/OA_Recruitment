# OA Recruitment — Claude Skills

This repository holds the Outsourcing Angel recruitment skills for Claude
(currently `candidate-screening` under `.claude/skills/`).

## Default skills location

The canonical, team-shared home for these Claude skills is the Google Shared
Drive folder:

```
G:\Shared drives\OA Public\5. Operations\2. Recruitment\CLAUDE SESSIONS
```

Because it lives on a Shared Drive, everyone on the team who has that drive
synced gets the same skills automatically.

## How to make that folder your default skills repository (Windows)

Claude looks for your personal skills in a config folder on your machine —
by default `C:\Users\<you>\.claude\skills`. To make Claude use the Shared
Drive folder instead, point Claude's config location at it with the
`CLAUDE_CONFIG_DIR` environment variable.

**One-time setup:**

1. Inside the Shared Drive folder, make sure there is a `skills` subfolder
   holding each skill (e.g. `...\CLAUDE SESSIONS\skills\candidate-screening\SKILL.md`).
2. Set the environment variable so it applies to every session:
   - Press `Win`, search **"Edit environment variables for your account"**.
   - Under **User variables**, click **New**.
   - Variable name: `CLAUDE_CONFIG_DIR`
   - Variable value: `G:\Shared drives\OA Public\5. Operations\2. Recruitment\CLAUDE SESSIONS`
   - Click **OK**, then restart your terminal / Claude Code.
3. Verify: run `claude` and check that the `candidate-screening` skill is
   listed and triggers.

After this, any skill you add to
`...\CLAUDE SESSIONS\skills\` becomes available in all your Claude sessions,
and to every teammate with the drive synced.

## Keeping this repo and the Shared Drive in sync

This GitHub repo is the version-controlled source of truth. To update the
Shared Drive from the repo, copy the contents of `.claude/skills/` into
`...\CLAUDE SESSIONS\skills\`. To bring a change from the drive back into
version control, copy it into `.claude/skills/` here and commit.
