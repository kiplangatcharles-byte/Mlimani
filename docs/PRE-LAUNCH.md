# Mlimani — Pre-Launch Checklist

Every open item from DEV-BRIEF.md §15. Each item is tagged with who owns the next action:

- **[CLIENT ASSET]** — supply a file or value; code is already wired to receive it, zero dev work needed
- **[CLIENT DECISION → DEV]** — decide first, then dev implements; additional code work required after sign-off
- **[CLIENT DECISION]** — copy or content call only; dev may need a one-line content change

Brand color palette is the one §15 item that is fully resolved — colors were supplied via BRAND.md and are implemented. Everything else below remains open.

---

## Ready to activate — code in place, client supplies the asset

The scaffolding is built. Drop in the asset or value and it goes live with no further dev work.

- [ ] **Real stats figures** `[CLIENT ASSET]`
  Replace the four placeholder tiles in `content/stats.json` with confirmed numbers (e.g., countries served, professionals guided, pass rate, partner employers). Each tile is `{ "value": "...", "label": "..." }`.

- [ ] **Real, permissioned testimonial(s)** `[CLIENT ASSET]`
  The testimonial in `content/testimonials.json` is a placeholder. Replace with a real, permission-granted quote before launch. Fields: `quote`, `name`, `role`, `route` (e.g., "Lagos → Manchester"). Component supports multiple records if more than one is supplied.

- [ ] **Partner / licensing body logos** `[CLIENT ASSET]`
  The Logo Bar section on the Home page is a placeholder `<section>`. Supply image files and update `app/page.tsx` to render them. No structural component changes needed.

- [ ] **Logo files** `[CLIENT ASSET]`
  `components/Logo.tsx` currently renders a text wordmark. Swap the inner `<span>` for a `<Next/Image />` using the supplied file — one-line change; Header and Footer update automatically.

- [ ] **Typography confirmation** `[CLIENT DECISION]`
  Build uses Plus Jakarta Sans + Inter as a stand-in (temporary default, noted in BRAND.md). If the brand guide specifies different typefaces, update the two `next/font/google` imports in `app/layout.tsx` and the `--font-heading` / `--font-body` variables in `app/globals.css`. One-file change per font.

- [ ] **Phone number** `[CLIENT ASSET]`
  Add to the contact data consumed by `app/about/page.tsx` and `components/Footer.tsx`. Both components already have conditional rendering — the phone line activates the moment a non-null value is present. No code change needed.

- [ ] **Email address** `[CLIENT ASSET]`
  Same as phone above. Conditional rendering already in place in both Footer and About.

- [ ] **Team member roles — 5 of 6** `[CLIENT ASSET]`
  Add `role` values to the five records currently showing `"role": null` in `content/team.json`. Role lines are hidden when null and appear automatically once populated. No code change needed.

- [ ] **Event content, or explicit launch-empty confirmation** `[CLIENT ASSET]`
  The Event table in the database is empty. Either create at least one event via `/admin` (fields: title, date, format, description; link is optional) or confirm the page should launch in holding-state. The holding state ("No upcoming events — get notified") and the listing state are both built; the page switches automatically based on the database query result.

- [ ] **Production admin credentials** `[CLIENT ASSET]`
  The seeded admin account uses a placeholder test email and password (`test@gmail.com` / `testing123`). Before launch, run the seed script with real credentials for each team member who will use the admin panel — blocked on confirmed individual emails (same gap as the team roles item). Delete or replace the test account at the same time.

- [ ] **`AUTH_SECRET` for production** `[CLIENT ASSET]`
  The secret in `.env.local` is the one generated during development. Generate a new secret for each deployment environment (`npx auth secret`) and set it as an environment variable on the hosting platform — never reuse a dev secret in production.

---

## Decisions needed — client decides, then dev implements

Each item below requires a client decision before the relevant code can be written or finalised.

- [ ] **Enroll form field list** `[CLIENT DECISION → DEV]`
  The current form includes: pathway selector, name, email, phone, country of residence, qualification level. These fields are flagged in `app/enroll/EnrollForm.tsx` as a reasonable assumption pending client sign-off. Any additions or removals require a code change to the form component before launch.

- [ ] **CRM / submission destination for both forms** `[CLIENT DECISION → DEV]`
  `/api/enroll` and `/api/lead-capture` are currently stub endpoints that log payloads to the console. Client must choose where submissions are delivered (CRM, email inbox, Zapier webhook, spreadsheet, etc.). Integration code must be written after the decision. Also covers whether submitted applicants receive an autoresponder confirmation email — likely expected for a service business, not currently specified.

- [ ] **Analytics platform** `[CLIENT DECISION → DEV]`
  No tracking code is in place. Client must choose a platform (e.g., Google Analytics 4, Plausible, Segment). After sign-off, dev must instrument: page views; enroll form submissions with pathway/course slug as an event property; email capture submissions. The slug property is the data point that reveals which pathway/course converts best — important to wire correctly from day one.

- [ ] **Pricing approach** `[CLIENT DECISION → DEV]`
  No pricing section, page, or framing exists anywhere in the build. Client must decide on the approach (e.g., "request a quote," package tiers, free discovery call). Requires design and dev work to implement once decided.

- [ ] **"Map your route" assessment flow** `[CLIENT DECISION → DEV]`
  The brief identifies qualifying-question logic as a probable enhancement to the email capture form ("where are you today, what's your destination"). No assessment component has been built. Client must define the questions and branching logic before scoping begins. This is a significant feature addition — not a launch blocker, but should be sequenced as a post-launch phase.

- [ ] **Audience scope — "allied-health professionals" vs. Registered Nurses only** `[CLIENT DECISION]`
  The current hero and About copy reflects the source content verbatim ("healthcare and allied-health professionals"). If the intended audience is Registered Nurses specifically, this framing should be narrowed before launch. Affects copy on Home, About, and Coaching pages.

- [ ] **English Proficiency cross-link scope** `[CLIENT DECISION → DEV]`
  The brief flags that the English Proficiency course is likely relevant to multiple English-destination pathways (NCLEX USA/Canada, NMC-UK, AURN, New Zealand RN) beyond the current mapping to Ireland RN only. The live cross-link data follows `content/cross-links.json` exactly. Client must confirm the intended scope; expanding it requires updating `content/pathways.json` and `content/cross-links.json`.

- [x] **Production database — migrate from SQLite to hosted Postgres** `[CLIENT DECISION → DEV]`
  Completed 2026-06-18. Database is Neon PostgreSQL (`neondb`). Schema provider set to `postgresql`, Prisma adapter uses `@prisma/adapter-pg`, migration `20260618011348_init` applied and verified with `prisma migrate status`. Admin account seeded. `dev.db` is a local artefact only — not used in production.

---

*Last updated: 2026-06-18. Postgres migration to Neon complete. All remaining open items are client-owned (assets, decisions). Dev work is complete pending client content/decisions.*
