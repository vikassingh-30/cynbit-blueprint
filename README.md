# Cynbit Blueprint — Intelligent Project Discovery & Requirement Builder

> **Independent Assessment Prototype Notice:** This application is an independent Full Stack Developer Intern technical assessment prototype inspired by [cynbit.in](https://cynbit.in/). It is **not** an official Cynbit Technologies service, does not transmit personal data to Cynbit, and does not persist user inquiries.

---

## Overview

**Cynbit Blueprint** reimagines the `"The Blueprint"` section on Cynbit's Contact page by adding an **optional guided project discovery experience** alongside a preserved **Quick Inquiry** mode.

Based on a read-only audit of `cynbit.in` (`/`, `/services`, `/products`, and `/contact`), prospective clients currently encounter a generic 5-field inquiry form on `/contact` without guided scoping, structured industry options, or cross-page product/service context preservation. Cynbit Blueprint bridges that gap with:

- **Adaptive Multi-Step Discovery** supporting uncertain or early-stage requirements (`"Not sure yet"`).
- **Deterministic, Explainable Recommendations** grounded strictly in verified Cynbit services and proprietary SaaS products (`Cynbit Studio`, `TenantEase`, `Revio`).
- **Conceptual Solution Architecture & Roadmap:** Deterministic workflow node projections (with interactive node inspection), tailored 5-stage implementation sequences, and conditional automation capacity modeling.
- **Structured & Printable Project Briefs** (`.md`, `.json`, and `@media print` PDF) ready for technical scoping without personal contact exposure.
- **Evaluation & Before/After Analysis (`/evaluation`):** Interactive inquiry comparison and 24-scenario deterministic benchmark.
- **Quick Inquiry Alternative** preserved for visitors who already know what they want to ask.
- **Safe Demo Submission** validated server-side with Zod without storing or transmitting personal information.

---

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (inspired by Cynbit's `#f7fafa` surface, `#006067` deep teal, warm gold accents, and `Plus Jakarta Sans` + `Manrope` typography)
- **Validation:** Zod
- **Testing:** Vitest (unit & API handler tests) + Playwright (E2E & mobile viewport checks)
- **Deployment Target:** Vercel (stateless, zero external databases or paid AI APIs)

---

## Current Project Status

- **Phase 0 (Completed):** Website audit, feature definition, technical architecture, repository setup, grounded catalog & types, and minimal Next.js foundation build.
- **Phase 1 (Completed):** Interactive 4-step adaptive discovery wizard, deterministic explainable recommendation engine, URL context carryover & resilience, 3 editable example scenarios, Markdown/JSON brief exports, Quick Inquiry mode, and server-validated `/api/blueprint/*` endpoints.
- **Phase 2 (Completed):** Expanded Vitest unit/API suite, Playwright E2E regression tests (desktop & mobile), ARIA/keyboard accessibility improvements, and responsive layout verification.
- **Phase 2.5 (Completed):** Animated architectural hero, Live Blueprint Summary panel, dynamic conceptual solution architecture diagrams, personalized 5-stage planning roadmap, conditional automation capacity estimator, native `@media print` / PDF brief view, opt-in non-sensitive draft recovery, `/evaluation` 24-scenario benchmark & Before/After view, and Lighthouse/axe verification.
- **Phase 3 (Upcoming):** Public Vercel deployment and final technical report.

---

## Documentation

- [Website Audit (`docs/WEBSITE_AUDIT.md`)](./docs/WEBSITE_AUDIT.md) — Verified observations, hypotheses, and read-only boundaries from `cynbit.in`.
- [Architecture (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md) — Module layout, deterministic recommendation model, API design, and privacy safeguards.
- [Implementation Plan (`docs/IMPLEMENTATION_PLAN.md`)](./docs/IMPLEMENTATION_PLAN.md) — Phase 0–3 roadmap and acceptance criteria.

---

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint check
npm run test        # Vitest unit & route handler tests
npm run test:e2e    # Playwright E2E suite (requires Playwright Chromium)
npm run build       # Production Next.js build
```

If Playwright browsers are not yet installed locally:

```bash
npx playwright install chromium
```
