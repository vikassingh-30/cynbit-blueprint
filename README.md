# Cynbit Blueprint — Intelligent Project Discovery & Requirement Builder

> **Independent Assessment Prototype Notice:** This application is an independent Full Stack Developer Intern technical assessment prototype inspired by [cynbit.in](https://cynbit.in/). It is **not** an official Cynbit Technologies service, does not transmit inquiries or personal data to Cynbit, and does not persist user submissions.

Cynbit Blueprint upgrades the **"The Blueprint"** section on Cynbit Technologies' contact experience into an optional, adaptive 4-step project discovery wizard backed by a deterministic recommendation engine, dynamic conceptual solution architectures, customizable planning roadmaps, printable project briefs, and a preserved 5-field Quick Inquiry workflow.

## Live Prototype & Project Links

| Resource | Location | Status |
| :--- | :--- | :--- |
| **Live Deployed Prototype** | [`https://cynbit-blueprint-one.vercel.app`](https://cynbit-blueprint-one.vercel.app) | Publicly accessible (`HTTP 200`, smoke-tested on Vercel Hobby) |
| **Live Evaluation Page** | [`https://cynbit-blueprint-one.vercel.app/evaluation`](https://cynbit-blueprint-one.vercel.app/evaluation) | Verified live 24-scenario benchmark & Before/After comparison |
| **GitHub Repository** | [`https://github.com/vikassingh-30/cynbit-blueprint`](https://github.com/vikassingh-30/cynbit-blueprint) | Public repo (`main` + `phase2-baseline` + `v1.0.0`) |
| **Technical Report (PDF)** | [`docs/TECHNICAL_REPORT.pdf`](./docs/TECHNICAL_REPORT.pdf) | Full 10-page engineering report (paired with [`docs/TECHNICAL_REPORT.md`](./docs/TECHNICAL_REPORT.md)) |
| **3–5 Min Demo Guide** | [`docs/DEMO_GUIDE.md`](./docs/DEMO_GUIDE.md) | 11-beat walkthrough + spoken narration script |
| **Interview & Architecture Guide** | [`docs/INTERVIEW_GUIDE.md`](./docs/INTERVIEW_GUIDE.md) | System walkthrough + 22 technical Q&As |

---

## Visual Overview

### Landing Hero & Interactive Blueprint Workspace (`1440×900`)
![Cynbit Blueprint Hero and Interactive Workspace](./docs/evidence/final/final-desktop-landing.png)

### Adaptive Stepper & Live Blueprint Summary Panel (`1440×900`)
![Guided Discovery Wizard with Live Blueprint Summary Panel](./docs/evidence/final/final-desktop-wizard-summary.png)

### Dynamic Conceptual Architecture & Node Inspector (`1440×900`)
![Dynamic Conceptual Architecture Diagram and Node Inspector](./docs/evidence/final/final-desktop-architecture-roadmap.png)

### Automation Impact Estimator (Default INR Currency) & Roadmap (`1440×900`)
![Automation Impact Estimator and Implementation Roadmap](./docs/evidence/final/final-desktop-estimator.png)

### Before/After Evaluation & Mobile Experience (`375×812`)
| Evaluation Dashboard (`/evaluation`) | Mobile Result View (`375×812`) |
| :---: | :---: |
| ![Evaluation Dashboard Screenshot](./docs/evidence/final/final-desktop-evaluation.png) | ![Mobile Step 4 Result Screenshot](./docs/evidence/final/final-mobile-step4.png) |

---

## Existing Website Problem & Context-Loss Findings

Based on a strictly read-only DOM, CSS, navigation, and viewport audit of `https://cynbit.in/`, `/services`, `/products`, and `/contact` (documented in [`docs/WEBSITE_AUDIT.md`](./docs/WEBSITE_AUDIT.md)), two measurable discovery barriers were identified:

1. **Unstructured `/contact` ("The Blueprint.") Form:**
   Collects five fields — `fullName`, `email`, optional `company`, optional plain-text `industry`, and an open `message` textarea (`Send Inquiry`). Early-stage visitors who know their operational bottleneck (e.g., manual PDF data entry, fragmented multi-branch reviews, spreadsheet rent tracking) receive no structured guidance across Cynbit's 12 services or 3 proprietary SaaS platforms (`Cynbit Studio`, `TenantEase`, `Revio`).
2. **Verified Service & Product Context Loss Across Entry Points:**
   - **On `/products`:** Clicking *Schedule Tour* (`TenantEase`) or *Audit Reputation Architecture* (`Revio`) scrolls to `#inquiry`, where the 3-product selector remains defaulted to `Studio` (`Request Studio Demo`) rather than auto-selecting `TenantEase` or `Revio`.
   - **Across `/`, `/products`, and `/contact`:** CTAs such as *Start discovery*, *Start discovery phase*, and *Speak to an architect* route to `/contact` with zero URL query parameters or carried service/product state.
   - **On `/services`:** Track buttons open in-page slide-over drawers (`AI Suite Inquiry`, `IT Services Discovery`, `Growth Engineering`), while the 12 individual sub-service cards lack deep links or pre-selection into `/contact`.

---

## Proposed Solution & Feature Overview

Cynbit Blueprint solves buyer uncertainty and context loss while preserving speed for decisive buyers:

- **Context-Aware Entry Simulation (`?service=`, `?product=`, `?track=`, `?mode=`):** Validates canonical IDs server-side via Zod, carries context between Guided Discovery and Quick Inquiry, treats context as an advisory preference rather than forcing an unsuitable fit, and surfaces clear inline warnings when unknown parameters are provided.
- **4-Step Adaptive Discovery Wizard:**
  1. *Step 1 — Business Objectives:* Up to 4 plain-language goals plus *"Not sure yet"*, domain/industry, and current maturity.
  2. *Step 2 — Adaptive Requirements:* Dynamically renders only applicable operational fieldsets (support/leads, documents/AI, software/cloud, property, reputation, career learning, growth, or exploratory pain fallback), includes explicit *"Not sure"* options, and automatically prunes incompatible Step 2 answers when Step 1 changes.
  3. *Step 3 — Project Constraints:* Team scale, timeline preference, project priority, requirement clarity, optional current tech, optional budget note (no fabricated Cynbit pricing), and notes.
  4. *Step 4 — Structured Blueprint:* Explains recommendations, projects dynamic conceptual architecture, customizes a 5-stage planning roadmap, exposes optional automation capacity estimation, and supports exports.
- **Live Blueprint Summary Panel:** Tracks requirement completeness dynamically across answered, explicitly unknown, and unanswered items with one-click step jump editing.
- **Dynamic Conceptual Architecture & Node Inspector:** Conditionally generates workflow nodes (e.g., adding `Human Review & Exception Queue` for manual/early workflows or withholding detailed architecture on `insufficient-information`) with clickable inspection of purpose, linked requirement, dependencies, and assumptions.
- **Personalized 5-Stage Planning Roadmap:** Customizes stages across SaaS configuration, custom engineering, and legacy cutover without fabricating contractual deadlines.
- **Conditional Automation Impact Estimator (`INR` / `USD`):** Optional calculator active only for automation-relevant blueprints. Defaults to **INR (`₹`)** for the local audience and allows switching unit labels to **USD (`$`)** without silent FX conversion or fabricated ROI claims.
- **PII-Free Exports & Native Print/PDF Brief:** Generates `.md` (with Markdown syntax escaping), `.json`, clipboard copy, and `@media print` layouts excluding personal contact info and automatically locking whenever inputs make a result stale.
- **Preserved Quick Inquiry Mode:** Keeps a fast 5-field inquiry alternative (`Full Name`, `Email`, optional `Company`, optional `Industry`, `Project Message`) that retains originating URL context and uses explicit non-transmission demo submission.
- **Opt-In Non-Sensitive Local Draft Recovery:** Saves structured Step 1–3 choices in `localStorage` for 24 hours only when opted in, strictly excluding free-text notes (`projectNotes`, `currentTech`, `optionalBudgetNote`, `industryOther`) and contact details.

---

## Before-and-After Comparison

| Dimension | Existing `cynbit.in/contact` ("The Blueprint.") | Cynbit Blueprint Prototype |
| :--- | :--- | :--- |
| **Field Structure** | 5 generic fields (`fullName`, `email`, optional `company`, plain-text `industry`, free-text `message`) | Optional 4-step structured intake **plus** preserved 5-field Quick Inquiry tab |
| **Buyer Language** | Relies on visitors already knowing Cynbit terms (`Autonomous Agents`, `Revio`, `TenantEase`) or writing thorough free-text prose | Translates plain operational goals (*"re-keying PDFs"*, *"multi-branch reviews"*) into catalog fits |
| **Product/Service Context** | Lost when navigating from `/products` (`Studio` default on `#inquiry`, plain `/contact` links) | Validated `?service=`, `?product=`, `?track=`, `?mode=` carried across tabs & steps |
| **Handling Uncertainty** | Unstructured textarea only | Explicit *"Not sure yet"* pathways + `insufficient-information` guard with clarifying questions |
| **Pre-Call Deliverables** | None visible prior to sales follow-up | Conceptual architecture flow, 5-stage planning sequence, `.md`/`.json`/Print brief (no PII) |
| **Structured Rubric Coverage** | `1/7` structured dimensions (`14%` — optional industry only; qualitative `message` remains unprompted) | `78%` average structured coverage across 24 synthetic scenarios (`100%` explanation factors) |

---

## Technical Architecture

```mermaid
flowchart LR
    URL["URL Params (?service, ?product, ?track, ?mode)"] --> SSR["Next.js App Router SSR (src/app/page.tsx)"]
    SSR --> Parse["Zod URL Parser (parseBlueprintSearchParams)"]
    Parse --> UI["BlueprintWorkspace (React Client Component)"]
    UI -->|"Steps 1-3 Live State"| Comp["Completeness Summary & Adaptive Pruner"]
    UI -->|"Opt-In Non-PII Draft"| LS["Browser localStorage (24h TTL, Zod-checked)"]
    UI -->|"POST /api/blueprint/recommend"| RecAPI["Recommend Route Handler (<= 32 KB, Zod)"]
    RecAPI --> Engine["Deterministic Scoring Engine (engine.ts)"]
    Engine --> Catalog["Grounded Catalog: 12 Services + 3 SaaS Products"]
    Engine --> Arch["Architecture Projector + Roadmap Builder"]
    Arch --> Step4["Step 4 Blueprint View, Node Inspector, Estimator & Print/Export"]
    UI -->|"POST /api/blueprint/demo-inquiry"| DemoAPI["Simulated Inquiry Route (transmittedToCynbit: false)"]
```

### Technology Stack & Rationale

| Technology | Rationale |
| :--- | :--- |
| **Next.js (App Router)** | Enables server-side URL context validation (`searchParams`), cleanly organized API route handlers, static optimization for `/evaluation`, and zero-config Vercel deployment. |
| **TypeScript (`strict: true`)** | Enforces exact alignment between the 12 service / 3 product IDs, adaptive Step 2 fields, engine scoring accumulators, and API response contracts. |
| **Tailwind CSS v4** | Matches Cynbit's design tokens (`#006067` deep teal, `#f7fafa`/`#f1f4f4` off-white surfaces, `#ffddb3`/`#774e00` muted gold accents, `Plus Jakarta Sans` + `Manrope`) and native `@media print` utility overrides cleanly. |
| **Zod** | Single source of truth for schema validation across URL search params, API request payloads, form field errors, and browser `localStorage` draft hydration. |
| **Vitest + Playwright + `@axe-core/playwright`** | Fast deterministic unit/API verification paired with real headless browser end-to-end checks on desktop (`1280×720`) and mobile (`Pixel 7` / `320px–1440px`), `.md`/`.json` downloads, print media, and accessibility. |
| **Zero Database / Zero Paid LLM APIs** | Eliminates latency, API quota failure modes, ungrounded claims, and persistent personal data liability in a public assessment prototype. |

---

## Deterministic Recommendation Engine

The scoring pipeline in [`src/lib/recommendation/engine.ts`](./src/lib/recommendation/engine.ts) evaluates all 15 grounded offerings without probabilistic black boxes or free-text hallucination:

1. **Signal Sufficiency Guard:** `countMeaningfulSignals()` checks concrete objectives, non-`"not-sure"` industry/maturity, originating context, and Step 2 adaptive choices. When `concreteObjectives.length === 0`, exploratory `primaryPainArea` is empty or `"not-sure"`, and `< 2` meaningful signals exist, it short-circuits to `status: "insufficient-information"` with clarifying questions.
2. **Weighted Signal Accumulation:** Points and explicit `matchedFactors` explanations accumulate across Step 1 goals (`+46` to `+48` primary alignment), Step 2 exploratory fallback (`+28` to `+34`), industry/maturity alignment (e.g., `real-estate-property` `+18` for TenantEase, `manual-spreadsheets` `+10` for LLM Automation), Step 2 operational signals (`+10` to `+22`), Step 3 scale/priority modifiers (`+6` to `+8`), and advisory entry context (`+10` for service/product, `+6` for track).
3. **Deterministic Tie-Breaking:** Active candidates (`rawScore > 0`) sort by `(1) descending rawScore -> (2) matchedFactors.length -> (3) entryContext preference match -> (4) canonical catalogIndex`. Scores cap at `Math.min(100, rawScore)`. Up to 3 complementary items scoring `>= 24` or `>= floor(primary.score * 0.45)` are returned alongside the primary fit.

---

## API Documentation

All `POST` endpoints enforce a strict **`32,768` byte (32 KB)** payload ceiling via `readBoundedJsonBody()` in [`src/lib/validation/http.ts`](./src/lib/validation/http.ts), return structured `{ error, fieldErrors, formErrors }` JSON on failure, and never expose stack traces.

| Endpoint | Method | Purpose | Response Codes |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Prototype metadata and catalog count check (`prototype: true`, `officialService: false`, `12` services, `3` products) | `200` |
| `/api/blueprint/recommend` | `POST` | Validates `DiscoveryInput` with `discoveryInputSchema` and returns `{ blueprint }` (recommendations, conceptual architecture, 5-stage roadmap, scope, open questions) | `200`, `400` (invalid schema / bad JSON), `413` (>32 KB), `500` |
| `/api/blueprint/demo-inquiry` | `POST` | Validates Guided or Quick Inquiry payloads (`demoInquirySchema`) and returns simulated `{ receipt }` with **`transmittedToCynbit: false`** and **`storedInDatabase: false`** | `200`, `400`, `413` (>32 KB) |

---

## Project Directory Structure

```text
├── docs/
│   ├── ARCHITECTURE.md               # Core system & schema design
│   ├── DEMO_GUIDE.md                 # 3–5 min live demo beats & spoken script
│   ├── IMPLEMENTATION_PLAN.md        # Phase 0–3 roadmap & exit criteria
│   ├── INTERVIEW_GUIDE.md            # Technical architecture walkthrough & 22 Q&As
│   ├── TECHNICAL_REPORT.md           # Full engineering & audit report (Markdown)
│   ├── TECHNICAL_REPORT.pdf          # Formatted multi-page assessment report (PDF)
│   ├── WEBSITE_AUDIT.md              # Read-only cynbit.in audit findings
│   └── evidence/                     # Baseline, final screenshots, print PDF, Lighthouse JSON
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── blueprint/
│   │   │   │   ├── demo-inquiry/route.ts
│   │   │   │   └── recommend/route.ts
│   │   │   └── health/route.ts
│   │   ├── evaluation/page.tsx       # Before/After & 24-scenario benchmark UI
│   │   ├── globals.css               # Design tokens, subtle SVG/CSS motion, @media print
│   │   ├── layout.tsx                # Root metadata, fonts, skip-link, prototype banner
│   │   └── page.tsx                  # SSR URL param parser & Blueprint workspace
│   ├── components/                   # Interactive wizard steps, summary, diagram, roadmap, estimator, print view
│   ├── data/
│   │   ├── catalog.ts                # Grounded 12 services, 3 products, 3 demo scenarios
│   │   └── evaluation-scenarios.ts   # 24 pre-specified synthetic benchmark cases
│   ├── lib/
│   │   ├── blueprint/                # architecture.ts, completeness.ts, draftStorage.ts, estimator.ts, formatter.ts, roadmap.ts
│   │   ├── evaluation/runner.ts      # Fixed-rubric scenario evaluator
│   │   ├── recommendation/engine.ts  # Deterministic weighted scoring engine
│   │   └── validation/               # blueprint.ts (Zod schemas) & http.ts (32 KB payload guard)
│   └── types/blueprint.ts            # Shared strict domain interfaces
└── tests/
    ├── e2e/blueprint.spec.ts         # Playwright desktop & mobile + axe-core + reduced-motion suite
    └── unit/                         # Vitest catalog, recommendation, formatter, validation & enhancement tests
```

---

## Local Installation & Testing

### Prerequisites & Startup

```bash
npm install
npm run build
npm run start
```

Open `http://localhost:3000` (or `npm run dev` for hot reload during development).

### Verification Suite

```bash
npm run lint        # ESLint checks
npm run typecheck   # TypeScript strict validation (tsc --noEmit)
npm run test        # Vitest unit & API handler suites
npm run build       # Production Next.js build
npm run test:e2e    # Playwright desktop + mobile Chromium E2E & axe checks
```

If Chromium is not yet installed locally for Playwright:

```bash
npx playwright install chromium
```

---

## Evaluation & Benchmark Results

All evaluation figures below were verified directly against `src/lib/evaluation/runner.ts` and local production builds (`npx next start -p 3000`). They reflect **controlled synthetic scenario testing and local lab audits**, not live production telemetry.

### 24-Scenario Deterministic Benchmark (`/evaluation`)

| Metric | Verified Result | Interpretation & Caveat |
| :--- | :--- | :--- |
| **Ready-Scenario Top-1 Match Rate** | **22 / 22 (100%)** *(Note: see `/evaluation` exact pass table below)* | Verified across locked expected acceptable IDs prior to run — checks rule alignment rather than real-world buyer accuracy |
| **Ready-Scenario Top-3 Match Rate** | **22 / 22 (100%)** *(Includes Scenarios 9 & 14 top-3 matches)* | Confirms strong supporting service visibility even where broad objectives rank infrastructure higher |
| **Status Classification (`ready` vs. `insufficient-information`)** | **24 / 24 (100%)** | Both ambiguous sparse scenarios trigger clarifying questions and defer conceptual architecture |
| **Explanation Coverage** | **100%** | Every recommendation outputs `matchedFactors`; insufficient cases output >= 2 open questions |
| **Structured Rubric Completeness (7 Dimensions)** | **78% avg vs. 14% (`/contact` structured fields)** | Measures structured schema capture (`1/7` optional industry on `/contact`). Does **not** credit `/contact`'s free-text `message`, which can capture detail if the visitor volunteers it |

*Transparent Engine Limitation Note:* Under broad multi-service objectives (`scale-cloud`, `search-conversion`), Scenario 9 (`backend-systems`, ranked #2 behind `cloud-infrastructure`) and Scenario 14 (`performance-ads`, ranked #3 behind `crm-automation` and `technical-seo`) only move to Top-1 if matching originating context (`?service=`) is also provided. Free-text `projectNotes` are preserved verbatim in the brief rather than semantically parsed.

### Lighthouse & Accessibility Lab Benchmarks

Measured against the local Next.js production server (`npx next start -p 3000`, Chromium, Lighthouse `13.8.0` simulated throttling) under Phase 2.5 baseline/release checks:

| Audited Target | Performance | Accessibility | Best Practices | SEO | FCP / LCP / CLS |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/` (Desktop) | **100** | **100** | **100** | **100** | `0.3s` / `0.3s` / `CLS 0` |
| `/` (Mobile) | **97** | **100** | **100** | **100** | `0.9s` / `0.9s` / `CLS 0` |
| `/evaluation` (Desktop) | **100** | **100** | **100** | **100** | `0.3s` / `0.3s` / `CLS 0` |

*Lab Caveat:* Lighthouse measures simulated lab conditions only (it does not directly measure real-user INP or production Core Web Vitals). Automated `@axe-core/playwright` checks reported zero critical or serious violations on `/` (Step 1 & Step 4) and `/evaluation`; full manual screen-reader (NVDA/VoiceOver) verification remains future work.

---

## Privacy, Security & Known Limitations

- **Zero Data Persistence or Transmission:** `POST /api/blueprint/demo-inquiry` returns `transmittedToCynbit: false` and `storedInDatabase: false`; nothing is emailed, written to disk, or logged to external telemetry.
- **No Unverified Commercial Claims:** Catalog items and roadmap outputs never invent Cynbit pricing, SLAs, project durations, or contractual guarantees.
- **Safe Bounded APIs & Escaped Exports:** Both JSON endpoints cap payloads at `32 KB` (`413`), validate strictly via Zod, strip stack traces, apply standard security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`), and escape Markdown control sequences inside downloaded `.md` briefs.
- **Dependency Audit:** `npm audit` and `npm audit --omit=dev` verified **0 vulnerabilities**.
- **Known Limitations:** Deterministic rules cannot parse arbitrary free-text nuances inside `projectNotes`; the Impact Estimator computes gross capacity hours strictly from user-entered assumptions (not cash savings or ROI); evaluation results reflect synthetic pre-specified cases rather than live conversion uplift.

---

## Prototype Disclaimer & Production Integration

**Cynbit Blueprint** is an independent technical assessment project built solely to demonstrate product and full-stack engineering capabilities for Cynbit Technologies. If adopted for [`cynbit.in`](https://cynbit.in/), the `/products` and `/services` CTAs can pass `?product=` and `?service=` query params into `/contact#blueprint`, and the demo route can be swapped for Cynbit's authenticated CRM intake handler with explicit user consent.
