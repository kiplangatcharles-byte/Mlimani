# Mlimani — Full Development Brief

*(In-chat, no files. This is the build-ready handoff that takes the previous IA/UX blueprint and turns it into something a dev team can scope, estimate, and build against — covering tech approach, design system, components, data models, functionality, and launch checklist.)*

---

## 1. PROJECT SUMMARY

**What's being built:** A multi-page marketing/conversion site for Mlimani, a healthcare career-mobility company. Core mechanic: route every visitor — regardless of entry point — toward a single Enroll/Apply form, pre-filled with context (pathway/course) wherever possible.

**Primary conversion event:** Enroll form submission.
**Secondary conversion event:** Email capture ("Start your global journey" / Events notify-me).

**Structural reality the dev team needs to internalize early:** This is not 7 unique pages — it's effectively **3 page types**: static marketing pages (Home, Coaching, About, Enroll), and two **repeatable, data-driven templates** (Pathway page × 13, Course page × 11). Build accordingly — do not hand-code 24 individual pages.

---

## 2. RECOMMENDED TECH APPROACH

These are recommendations based on what the content structure demands, not client-confirmed decisions — flagging clearly where a choice still needs sign-off.

- **Frontend:** Any modern component-based framework (React/Next.js, or equivalent) works well given the repeatable card/template pattern. Static-generation or hybrid rendering is appropriate since Pathway/Course content changes infrequently but should be easy to update without a redeploy.
- **Content management:** Because Pathways and Courses are structurally identical, repeatable records (name, step list, CTA), this content should live in a **headless CMS or structured content layer** — not hard-coded in templates. This lets non-developers (marketing) add a 14th pathway or update a pass-rate stat without a dev ticket.
  **Decision needed from client:** which CMS (e.g., a headless platform) — not specified in source material.
- **Form handling:** Enroll form and email captures need a backend endpoint or form-service integration that can pass a `pathway` parameter through.
  **Decision needed from client:** where submissions should land — CRM, email inbox, spreadsheet, etc. Not specified anywhere in the content provided.
- **Hosting/domain/email infrastructure:** Not specified in source content — flag as an open item with the client (the footer itself lists phone/email as "pending," confirming this isn't finalized yet).

---

## 3. INFORMATION ARCHITECTURE (RECAP)

```
Home
Pathways (hub)
 └─ /pathways/[slug] × 13
Courses (hub)
 └─ /courses/[slug] × 11
Coaching
Events
About (recommended addition)
Enroll
```

URL recommendation: `/pathways/nclex-usa`, `/courses/nclex-online-review`, etc. — clean, slug-based, supports the cross-link/pre-fill logic detailed in Section 8.

---

## 4. DESIGN SYSTEM SPECIFICATION

**GAP up front:** No brand guide, color palette, logo files, or typography was included in the source content. The recommendations below are a starting point derived from the *tone* of the existing copy (global, reassuring, structured, milestone-driven) — they are design-system scaffolding for the team to apply real brand assets to, not a substitute for an actual brand guide.

**Tone to design toward:** "Guided structure" — the copy leans heavily on steps, milestones, and process ("Four steps, fully supported"). The visual system should reinforce sequence and progress (numbered steps, progress indicators, checklist iconography) rather than purely decorative imagery.

**Typography**
- Two-typeface system recommended: one for headlines (confident, slightly editorial — reinforcing the "career accelerator" positioning) and one neutral, highly legible workhorse for body copy and the dense step-lists found on every Pathway/Course page.
- Define a scale: H1 (hero), H2 (section headers), H3 (card titles), body, small/caption (used heavily for stat labels and step counters).

**Color**
- **Decision needed from client:** no brand colors supplied. Recommend defining: 1 primary brand color, 1 accent/CTA color (used *only* for primary CTAs to keep "Apply Now"/"Start your journey" visually consistent and instantly recognizable site-wide), neutral grays for text/background, and a success/confirmation color for form states.

**Grid & Spacing**
- Standard responsive grid: 12-column desktop, collapsing to 4-column tablet, single-column mobile.
- Given the card-heavy layouts (13 pathway cards, 11 course cards), define a card grid that reflows cleanly: 3-up desktop / 2-up tablet / 1-up mobile minimum.

**Breakpoints**
- Mobile: ≤480px, Tablet: 481–1024px, Desktop: 1025px+. Standard, but call out specifically because the Pathway/Course grids and the 4-step Process block both need explicit mobile behavior defined (stacked steps, swipeable or stacked cards).

**Imagery/Iconography**
- **GAP:** No photography or icon set provided. Recommend a simple icon system for the 4 process steps (Assess/Prepare/License/Place) and for each pathway/course card category (exam, language, registration) — these can be built generically since the content doesn't specify a visual style.

---

## 5. REUSABLE COMPONENT LIBRARY

Build these once, reuse everywhere — this is the efficient path given the repeating content structure.

1. **Site Header/Nav** — Home | Pathways | Courses | Coaching | Events | Enroll, with persistent primary CTA "Start your journey" pinned in nav (per content: this CTA appears site-wide).
2. **Footer** — About blurb, team (linked to About page once built), office address, phone/email (pending), social icons, legal link.
3. **Hero Block** — eyebrow + H1 + subhead + dual CTA + trust line. Used on Home; reusable on About/Coaching if needed.
4. **Process Steps Block** — numbered 4-step layout (Assess/Prepare/License/Place). Used on Home; reference-able (smaller variant) on Pathway template per Section 3 recommendation in the previous brief.
5. **Stats Bar** — 4-tile stat block, each tile = number + label. Needs a CMS field so figures can be updated without a code change once real data exists.
6. **Logo/Partner Bar** — horizontal logo strip or marquee, CMS-managed (logos pending).
7. **Testimonial Card** — quote + name + role + route (e.g., "Lagos → Manchester"). Build to support multiple testimonials even though only one exists today — don't hardcode for one.
8. **Pathway Card** (grid item) — name, 2–3 visible step highlights (with "view all steps" if list is long), Apply Now CTA. Data-driven from CMS.
9. **Course Card** (grid item) — name, feature bullets, stat (e.g., "99% Passing Rate"), CTA. Data-driven from CMS.
10. **Step List Component** — ordered list used inside every Pathway/Course detail page; needs to render variable-length lists cleanly (some pathways have 4 steps, some have 7).
11. **Cross-Link Card** — "Prepare for this with [Course Name] →" / "Used for [Pathway Name] →" — small component referencing related content by slug.
12. **Primary/Secondary Button** — single consistent style for all "Apply Now," "Start your journey," "Get started" actions, since these route identically site-wide.
13. **Email Capture Form** — single email field + submit, used on Home and Events.
14. **Enroll Application Form** — pathway selector (dropdown, URL-param pre-fillable) + remaining fields (undefined — see Section 8) + submit + success/confirmation state.
15. **Group/Category Block** — used specifically on Coaching to cluster services (Job Search Support / Interview & Offer Support / Immigration Support / Career Success Program featured callout).

---

## 6. DATA MODEL / CMS SCHEMA

**Pathway** (13 records)
- `name` (text) — e.g., "NCLEX USA"
- `slug` (text)
- `steps` (repeatable list of text items)
- `related_courses` (reference field → Course records, per the mapping identified earlier)
- `cta_label` (text, default "Apply Now")

**Course** (11 records)
- `name` (text)
- `slug` (text)
- `features` (repeatable list of text items — formats, pass rates, partner names, etc.)
- `stat_highlight` (text, e.g., "99% Passing Rate") — optional, only some courses have this
- `related_pathways` (reference field → Pathway records)
- `cta_label` (text — **GAP:** wording not specified in source content, default to "Apply Now" pending client confirmation)

**Team Member** (6 records)
- `name`, `role` (**GAP:** 5 of 6 roles unconfirmed — field should exist but stay empty/hidden until populated, not launched with placeholder text)

**Testimonial** (repeatable, currently 1 placeholder record)
- `quote`, `name`, `role`, `route` (origin → destination)

**Stat** (4 records on Home)
- `value`, `label` — flagged as placeholder data, schema should support easy editing once real figures are confirmed

**Event** (schema only — zero real records, per the content gap)
- `title`, `date`, `format`, `description` — build the content type now so Events isn't a dev blocker later, even though it launches empty.

---

## 7. PAGE-BY-PAGE FUNCTIONAL SPECS

### HOME
- Hero CTAs: "Find your pathway" → `/pathways`; "How it works" → anchor-scroll to Process section.
- Process block: static content, 4 items, icon + label + description.
- Stats bar: CMS-pulled, 4 tiles — **build the dynamic binding now even though data is placeholder**, so swapping real numbers later requires zero dev work.
- Testimonial: CMS-pulled, support rotation/carousel if more than one testimonial is added later (schema should anticipate this even if only 1 exists at launch).
- Cross-sell block: 2 CTAs → `/coaching` and a course (e.g., `/courses/english-proficiency` for "Languages" — confirm exact target course with client since "Languages" isn't a 1:1 named course).
- Email capture: on submit, **GAP** — no defined destination/flow. Minimum viable build: capture email + optional "where are you today" free-text or dropdown, store to CRM/sheet, show confirmation state. Actual qualifying questions need client input before this can be finalized as more than a basic email-only capture.

### PATHWAYS HUB (`/pathways`)
- Renders all Pathway CMS records as cards, no pagination needed at 13 items.
- No filtering/search specified or obviously needed at this volume — keep simple unless pathway count grows.

### PATHWAY DETAIL (`/pathways/[slug]`)
- Pulls: name, steps, related courses.
- Renders Step List component.
- Renders Cross-Link Card(s) for each related course.
- "Apply Now" button: routes to `/enroll?pathway=[slug]` — **this URL param is the mechanism for pre-filling the Enroll form's pathway selector.** This is the single most important functional detail in the entire site; without it, every page's CTA loses its contextual value.

### COURSES HUB (`/courses`)
- Same pattern as Pathways hub.

### COURSE DETAIL (`/courses/[slug]`)
- Pulls: name, features, stat highlight, related pathways.
- Renders Cross-Link Card(s) back to related pathway(s).
- CTA target/behavior: **GAP**, wording and destination unconfirmed (Apply Now vs. Enroll vs. something else) — flag for client decision; recommend treating identically to Pathway CTA (→ `/enroll?course=[slug]`) for consistency, pending sign-off.

### COACHING
- Static page, no dynamic data needed.
- Renders 4 service groups (per categorization in the previous brief) — can be hardcoded or lightly CMS-managed if the client wants to edit service line items without a dev.
- CTA → `/enroll` (no pre-fill context available, since Coaching doesn't map to a specific pathway/course).

### EVENTS
- Renders Event CMS records if any exist; if zero, render holding state ("No upcoming events — get notified") + email capture (reuse Home's component).
- Build the listing logic now so the page activates automatically the moment the client adds a real event record — no future dev ticket needed for that.

### ABOUT (recommended)
- Static company overview block.
- Team grid: pulls Team Member CMS records — **build so members with no `role` populated either show name-only or don't render**, rather than launching with visible "[role pending]" text.
- Contact block: address is static/known; phone/email fields should exist in CMS so they activate the moment the client confirms them, without a redeploy.

### ENROLL
- Form fields: **GAP** — only the pathway selector is confirmed by source content. Minimum required additional fields to make this functional: name, email, phone, country of origin/residence, qualification level. **This needs explicit client confirmation before this form is built** — right now it's the single biggest functional unknown on the entire site.
- Pathway selector: reads `?pathway=` or `?course=` URL param on load and pre-selects accordingly; otherwise defaults to blank/"Select your pathway."
- Submit behavior: **GAP** — destination system (CRM/email/sheet) unconfirmed.
- Success state: confirmation message/page required at minimum, even before integrations are finalized.

---

## 8. FORMS, LOGIC & CONVERSION TRACKING

**URL param pre-fill logic** (core mechanic, applies across the whole site):
Every "Apply Now" button on a Pathway or Course page passes its slug into the Enroll URL. The Enroll form reads that param on mount and pre-selects the matching dropdown option. This is what makes the "single destination, many entry points" conversion model in the IA brief actually work in practice — it should be treated as a P0 functional requirement, not a nice-to-have.

**Validation requirements** (standard, applies to both forms):
- Email field: format validation.
- Required field indicators and inline error states.
- Disable submit button during request; show loading state.
- Clear success/failure messaging post-submit.

**Integration requirements — all open decisions, none specified in source content:**
- Email delivery service or CRM endpoint for Enroll submissions.
- Email delivery service for the Home/Events capture form.
- Whether submissions trigger an autoresponder/confirmation email to the applicant (likely expected for a service like this, but not specified — flag for client).

---

## 9. NAVIGATION & CROSS-LINK LOGIC

- Primary nav persists site-wide; "Start your journey" CTA in nav should always point to `/enroll` with no param (generic entry).
- Pathway ↔ Course cross-link table (build as a config/mapping, not hardcoded per-page):

| Pathway | Related Course(s) |
|---|---|
| NCLEX USA | NCLEX Online Review |
| NCLEX Canada | CBA and SLA Prep |
| NMC-UK | NMC-CBT, UK OSCE |
| AURN Program | OSCE Australia |
| Ireland RN | English Proficiency |
| New Zealand RN | NZ-IQN Theory and OSCE Prep |
| Germany Nursing Program | German Language |
| Pflege Ausbildung | German Language |
| DHA Dubai | Prometric Exam Preparation (UAE & Qatar) |
| DOH Abu Dhabi | Prometric Exam Preparation (UAE & Qatar) |
| MOH UAE | Prometric Exam Preparation (UAE & Qatar), MOHAP Preparation |
| MOPH Qatar | Prometric Exam Preparation (UAE & Qatar) |
| SCFHS KSA | Saudi Licensing Exams Preparation |

*(English Proficiency is also likely relevant to multiple other English-speaking-destination pathways, e.g. NCLEX USA/Canada, NMC-UK, AURN, New Zealand RN — content doesn't explicitly state this, so flagging as a probable-but-unconfirmed mapping for client review rather than asserting it as fact.)*

---

## 10. SEO REQUIREMENTS

- Unique title/meta description per Pathway and Course page (templated from CMS fields — e.g., "{{name}} | Mlimani Pathways") rather than duplicated boilerplate, since 13+11 nearly-identical pages risk thin/duplicate-content issues if not handled carefully.
- Semantic heading structure: one H1 per page (pathway/course name), steps as H2/H3 or list, not buried in generic divs.
- Each Pathway/Course should have a unique, crawlable URL (already covered by the slug-based routing above).
- **GAP:** No target keywords, meta copy, or SEO strategy provided in source content — this brief covers technical SEO scaffolding only; content/keyword strategy is a separate workstream.

---

## 11. PERFORMANCE REQUIREMENTS

- Image optimization/lazy-loading for logo bar, any future photography, and event imagery once added.
- Given 24 near-identical template pages, ensure the build doesn't bloat bundle size — share components, don't duplicate code per pathway/course.
- Target standard performance benchmarks (fast load on mobile, given the audience is global and may be on variable connections — relevant given "12k+ professionals" across "40+ countries" framing, even with that stat unverified, the *implication* of a global, possibly lower-bandwidth audience is a legitimate technical consideration).

---

## 12. ACCESSIBILITY REQUIREMENTS

- Form fields (Enroll, email capture) need proper labels, not placeholder-only text, for screen reader support.
- Color contrast compliance once the brand palette is finalized (flagging now since palette doesn't exist yet — build this check into the design phase, not after).
- Keyboard-navigable nav, dropdown (pathway selector), and card grids.

---

## 13. ANALYTICS & CONVERSION TRACKING

- Track as primary conversion events: Enroll form submission (with pathway/course param captured as a property, so you can report "which pathway converts best"), and email capture submission.
- Track CTA click-through by source page (Home vs. specific Pathway vs. specific Course) to validate or invalidate the cross-link strategy in Section 9 once live.
- **GAP:** No analytics platform specified in source content — needs client decision before implementation.

---

## 14. QA & TESTING CHECKLIST

- Verify URL-param pre-fill works for all 13 pathways and all 11 courses, not just a sample.
- Verify cross-link mapping renders correctly in both directions (Pathway → Course and Course → Pathway).
- Responsive QA on card grids (13-item and 11-item) at all three breakpoints.
- Form validation and error-state QA on both forms.
- Confirm Events page degrades gracefully with zero records (this will be its real launch state).
- Confirm Team grid degrades gracefully with missing `role` data (this will likely be its real launch state for 5 of 6 members).

---

## 15. PRE-LAUNCH CONTENT/ASSET CHECKLIST

Consolidating every open gap from this and the prior brief into one punch list — nothing here is a design or dev task, all of it requires client input/assets before the related component can go live as intended:

- Real stats bar figures (countries, professionals guided, pass rate, partner employers)
- Real, permissioned testimonial(s)
- Partner/licensing body logos
- Brand color palette, typography, logo files
- Confirmed phone number and email address
- Confirmed roles for 5 of 6 team members
- Pricing approach (even minimal — "request a quote" framing) for the objection-handling gap identified earlier
- Defined Enroll form field list beyond the pathway selector
- Defined CRM/email destination for form submissions
- Defined logic/questions for the "map your route" assessment flow
- Decision on whether "allied-health professionals" (hero) is an accurate audience claim or needs to be narrowed to Registered Nurses only
- At least one real Event record, or explicit confirmation the page should launch empty
- CMS/platform decision, analytics platform decision

---

## 16. SUGGESTED BUILD PHASES

**Phase 1 — Foundation:** Design system (once brand assets land), component library build-out, CMS schema setup for Pathway/Course/Team/Testimonial/Event/Stat.

**Phase 2 — Static pages:** Home, Coaching, About (these can be built and reviewed without waiting on full CMS population).

**Phase 3 — Templated pages:** Pathway hub + detail template, Course hub + detail template, populated via CMS — fastest phase once Phase 1 components exist, since it's one template × 24 data records, not 24 builds.

**Phase 4 — Forms & logic:** Enroll form (pending field confirmation), URL-param pre-fill, email capture, cross-link mapping.

**Phase 5 — Events, analytics, SEO pass, QA, pre-launch checklist closure.**

This phasing lets the team start building immediately on Phases 1–2 while the open client decisions in Section 15 get resolved in parallel, rather than blocking the entire project on them.
