---
name: candidate-database-search
description: Search the Outsourcing Angel Candidate Database in Notion for existing candidates/VAs who match a supplied job description, checking their resume, skillsets, and tools. Use this skill whenever the user wants to source, find, search, shortlist, or pull candidates from the existing talent pool/database against a role or JD — e.g. "who in the database can do X", "find me a VA for this client brief", "search our candidates for Shopify + email marketing experience", "any appointment setters in the pool?", "source from Notion for this job description", or pastes a JD and asks who we already have. Triggers on requests to match, rank, or shortlist people already in Notion (as opposed to screening one newly-shared resume — for that use candidate-screening).
---

# Candidate Database Search

Source and shortlist candidates from the **👨‍🔧 Candidates** database in Notion (Outsourcing
Angel's talent pool) against a supplied job description. The job is to find the people already in
the database who best fit the role, backing every match with evidence from their **resume,
skillset tags, and tools** — not tag keywords alone.

Read `references/database-reference.md` for the exact data source URL, the full skillset and tool
vocabularies, every property name, and copy-paste query recipes. Do that before querying.

## When to use vs. candidate-screening

- **This skill** — the candidate(s) already live in the Notion database and the user wants to
  *find/rank* them against a role. Sourcing, shortlisting, "who do we have for…".
- **candidate-screening** — deep evaluation of a resume or application (often one person, often
  freshly shared). After this skill produces a shortlist, hand top matches to `candidate-screening`
  for a full scorecard when the user wants depth.

## Workflow

### 1. Pin down the requirements
Get or infer from the JD: the **role/skillset**, **must-have tools/software**, **nice-to-haves**,
**years/level of experience**, and any hard filters (availability, timezone, weekend work, budget/
rate, English level). If no JD was supplied, ask for it or the role + must-have tools before
searching — searching against a vague brief wastes the recruiter's time. State any assumptions.

### 2. Translate JD language into database vocabulary
Map the role to `Skillsets` / `Skillset - FEATURED` options and each named tool to `[vapage] Tools`
options (exact spelling matters for filters). List synonyms and adjacent skills too — a good match
may be tagged differently than the JD words it. See the mapping examples in the reference.

### 3. Query for a broad candidate set (favor recall first)
Cast wide, then narrow. Combine two passes:
- **Structured SQL** (`notion-query-data-sources`) — filter on skillset tags **OR** tool tags
  **OR** the free-text skill/tool/experience fields, using `LIKE '%...%'` with several synonyms.
- **Semantic search** (`notion-search` scoped to the data source) — catch resumes that describe
  the work in different words. Run one search per key concept.

Always **exclude `Hired Status = 'DO not Contact'`**. Note who is already `Hired`/`Benched` vs
`In Pool` — the user may want only available people; if unclear, include everyone and label status.

### 4. Verify against the resume and full record — the required check
Tag keywords are weak evidence. For each promising candidate, `notion-fetch` their page and
**check the actual `CV / Resume` file** plus `Work Experience`, `VA  Overview`, free-text
`Skills`/`Tools`, and `[vapage] Description`. Download the resume attachment when its contents
decide the match. Apply the evidence tiers from `candidate-screening`:
- **Verified** — resume/portfolio shows the work done in that exact tool/skill.
- **Claimed** — only a tag or a skills-list keyword.
- **Absent** — required by the JD, not found anywhere.

Never upgrade Claimed to Verified by inference, and never invent experience to fill a gap.

### 5. Rank and present the shortlist
Rank by must-have coverage first (Verified > Claimed), then nice-to-haves, then availability/level.
Be honest about partial matches and gaps; a short accurate list beats a padded one.

## Output

Lead with a ranked shortlist the recruiter can act on in seconds:

```markdown
## Shortlist for [Role] — [N] candidates from the database

### 1. [Name] — [one-line why they fit]
- **Notion:** [page link]  ·  **Status:** [Hired Status]  ·  **Availability:** [...]
- **Must-haves:** [tool/skill] Verified · [tool/skill] Claimed · [missing] Absent
- **Resume evidence:** [concrete detail from CV / Work Experience]
- **Gaps / to probe:** [what's missing or unverified]
- **Contact:** [Email] · [Phone]

### 2. ...
```

Close with: which must-haves no one covers well, and a suggested next step (e.g. "run
`candidate-screening` on the top 2", or "widen the search — only 1 has verified Xero").

## Guardrails

- **Respect the data.** Never contact or expose `DO not Contact` candidates. This is a read/search
  task — do not edit candidate records unless the user explicitly asks.
- **Evidence over keywords.** A match isn't confirmed until the resume or a free-text field backs
  it. Say "tagged but unverified" when that's all you have.
- **No fabrication.** Don't invent candidates, tools, experience, or contact details. If the
  database has nobody strong, say so and suggest widening criteria rather than padding the list.
- **Schema drift.** If a property or option name doesn't match, `notion-fetch` the database to
  re-read the live schema before concluding a field is empty.
- **Scope.** Only the Candidates database is authoritative here; the VA Database and other Notion
  sources are separate — don't silently pull from them unless asked.
