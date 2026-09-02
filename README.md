# OA VA Hub

A portal for Active Virtual Assistants at Outsourcing Angel — modeled after the
OA VA Hub concept. Each VA signs in with their own account, sees their **Angel
ID** and account details, and can browse the full resource library (policies,
training, tools, payroll, templates, and support contacts).

## Features

- **Login for every VA** — credential-based sign-in, one account per VA.
- **Angel ID card** — shown on the dashboard and profile page, with role,
  team, client, start date, and status at a glance.
- **Resource library** — searchable and filterable by category:
  Getting Started, Policies & Compliance, Training & Development, Tools &
  Software, Payroll & Benefits, Templates & Guides, and Support & Contacts.
- **Announcements** — pinned/latest company updates on the dashboard.
- **Session-protected routes** — signed, HTTP-only session cookie; every page
  except `/login` requires a valid session (enforced in middleware).

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- `bcryptjs` for password hashing
- Sessions signed with HMAC-SHA256 via the Web Crypto API (no extra JWT
  library needed) — works in both the Node.js and Edge runtimes.

## Getting started

```bash
npm install
cp .env.example .env.local   # then set SESSION_SECRET to a random value
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/login`.

### Demo accounts

All seed VAs use the password `Angel@2026`:

| Username           | Angel ID    | Name             | Role                        |
|--------------------|-------------|------------------|------------------------------|
| `maria.santos`     | AGL-10234   | Maria Santos     | Executive Virtual Assistant |
| `juan.delacruz`    | AGL-10456   | Juan Dela Cruz   | Marketing Virtual Assistant |
| `angel.reyes`      | AGL-10789   | Angel Reyes      | Bookkeeping Virtual Assistant |
| `grace.villanueva` | AGL-11021   | Grace Villanueva | Customer Support VA (on leave) |

## Project structure

```
src/
  app/
    page.tsx              # Dashboard (Angel ID card, quick links, announcements)
    login/page.tsx         # Sign-in page
    resources/page.tsx     # Resource library
    profile/page.tsx       # Full VA profile
    api/auth/login/route.ts
    api/auth/logout/route.ts
  components/               # Navbar, AppShell, AngelIdCard, ResourceLibrary, ...
  lib/
    auth.ts                 # Credential verification, getCurrentVa()
    session.ts               # Sign/verify session cookies (Web Crypto HMAC)
    data/
      vas.ts                 # Seed VA directory (Angel IDs, roles, demo passwords)
      resources.ts            # Resource library content
      announcements.ts         # Dashboard announcements
  middleware.ts               # Redirects unauthenticated requests to /login
```

## Data model & where this would plug into real systems

This project ships with an in-memory **seed dataset** (`src/lib/data/`) so it
runs standalone with no external services. To take it to production:

- Replace `src/lib/data/vas.ts` with a real database table (or a sync job
  from the HR/HRIS system) keyed by Angel ID, and swap `findVaByUsername` /
  `findVaById` for real queries.
- Replace `src/lib/data/resources.ts` and `announcements.ts` with a CMS or
  database table so non-engineers can update the resource library without a
  deploy.
- Consider SSO (Google Workspace / Okta) if VAs already have company Google
  accounts, instead of the current username/password login.

## Known follow-ups before production use

- `next` is pinned to the latest `14.2.x` patch. A handful of `npm audit`
  advisories (mostly Server Actions / Image Optimization edge cases) are
  only fixed in Next.js 16, which is a breaking major-version upgrade —
  recommended as a follow-up rather than bundling it into this build.
- Add rate limiting / lockout on the login endpoint before exposing this
  publicly.
