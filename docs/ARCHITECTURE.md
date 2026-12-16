# Architecture — Cynbit Blueprint

> **Prototype Notice:** Cynbit Blueprint is an independent technical assessment prototype inspired by Cynbit Technologies' public website (`cynbit.in`). It is **not** an official Cynbit service, does not submit inquiries to Cynbit, and does not persist personal information.

---

## 1. System Objectives & Design Principles

1. **Solve the Contact Discovery Gap:** Transform Cynbit's existing `"The Blueprint"` section from a generic 5-field form into an optional, adaptive requirement builder while keeping a fast `Quick Inquiry` mode.
2. **Deterministic & Explainable Intelligence:** Replace black-box LLM calls with a transparent, weighted rule-and-signal recommendation engine grounded strictly in verified Cynbit capabilities.
3. **No Hallucinated Commitments:** Never invent pricing, fixed timelines, guarantees, or unverified capabilities. Label every output as advisory prototype guidance pending Cynbit architectural scoping.
4. **Lightweight, Stateless Deployment:** Zero databases, zero auth complexity, zero paid external APIs, and Vercel-ready Next.js App Router execution.

---

## 2. Technology Stack

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) | Unified full-stack React UI + server Route Handlers, seamless Vercel deployment. |
| Language | TypeScript (`strict: true`) | Shared domain contracts across catalog, engine, validation, API, and UI. |
| Styling | Tailwind CSS v4 | Matches `cynbit.in` token architecture (`#f7fafa` surface, `#006067` teal, gold accents, `Plus Jakarta Sans` + `Manrope`). |
| Validation | Zod | Single source of truth for client UX validation and server-side API validation. |
| Unit & API Testing | Vitest | Fast deterministic tests for scoring rules, uncertainty paths, Markdown export, and API schemas. |
| E2E Testing | Playwright | Verifies multi-step discovery, context pre-selection, downloads, quick inquiry, and mobile responsiveness. |

---

## 3. Modular Directory Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts                  # Lightweight health & catalog metadata endpoint
│   │   ├── blueprint/recommend/route.ts     # Server-side Zod validation + deterministic engine
│   │   └── blueprint/demo-inquiry/route.ts  # Safe simulated inquiry receipt, zero PII storage
│   ├── evaluation/page.tsx                  # Before/After comparison & 24-scenario evaluation
│   ├── globals.css                          # Cynbit-inspired Tailwind v4 theme tokens & @media print
│   ├── icon.svg                             # Prototype SVG icon
│   ├── layout.tsx                           # Root layout, Google fonts, skip link & prototype banner
│   └── page.tsx                             # Main Cynbit Blueprint entry experience
├── components/                              # Modular UI (ArchitecturalHero, LiveSummary, Wizard, ArchitectureDiagram, Roadmap, Estimator, PrintableReport, QuickInquiry)
├── data/
│   ├── catalog.ts                           # Grounded Cynbit service & product catalog + discovery options
│   └── evaluation-scenarios.ts              # 24 fixed representative scenarios for evaluation
├── lib/
│   ├── blueprint/
│   │   ├── architecture.ts                  # Conditional conceptual solution architecture projector
│   │   ├── completeness.ts                  # Live field completeness & unknown/unanswered tracker
│   │   ├── draftStorage.ts                  # Opt-in 24h local draft persistence (no free-text/PII)
│   │   ├── estimator.ts                     # Conditional automation capacity calculator
│   │   ├── formatter.ts                     # Structured Blueprint summary + .md / .json export builder
│   │   └── roadmap.ts                       # Personalized 5-stage implementation roadmap builder
│   ├── evaluation/
│   │   └── runner.ts                        # Deterministic 24-scenario benchmark runner
│   ├── recommendation/
│   │   └── engine.ts                        # Deterministic scoring, explainability, ambiguity handling
│   └── validation/
│       └── blueprint.ts                     # Shared Zod schemas (discovery input, quick inquiry, demo submit)
└── types/
    └── blueprint.ts                         # Strict TypeScript domain interfaces
tests/
├── unit/                                    # Vitest unit & route handler tests
└── e2e/                                     # Playwright browser journey & mobile/a11y checks
```

---

## 4. Grounded Domain & Recommendation Model

### 4.1 Verified Cynbit Catalog (`src/data/catalog.ts`)
- **AI Automation Suite (`ai-automation`):** `Autonomous Agents`, `LLM Automation`, `AI Voice Agents`, `AI Stack Integration`.
- **Custom IT & Cloud Solutions (`custom-it`):** `Full-Stack Development`, `Backend Systems`, `Cloud Infrastructure`, `Legacy Migration`.
- **Growth & Funnel Engineering (`growth-engineering`):** `Technical SEO`, `CRM Automation`, `Funnel Optimization`, `Performance Ads` (surfaced only when marketing/search/funnel objectives are selected).
- **Proprietary SaaS Suite (`saas-products`):** `Cynbit Studio`, `TenantEase`, `Revio`.

### 4.2 Deterministic Recommendation Engine (`src/lib/recommendation/engine.ts`)
- **Inputs:**
  - `entryContext` (optional pre-selected track, service, or product from URL params—directly addressing context loss on `/services`, `/products`, and `/contact`).
  - `objectives` (multi-select business goals, including `"not-sure"`).
  - `industry` (structured choices + custom `"Other"` + `"Not sure"`).
  - `startingPoint` (greenfield, manual/spreadsheet process, legacy monolith, existing SaaS stack, or `"not-sure"`).
  - `adaptiveSignals` (conditional follow-ups shown based on chosen objectives/starting point, e.g., document vs voice vs lead workflows, cloud vs full-stack, multi-location reviews, property/rent ops, skill evaluation).
  - `organizationScale`, `timelineHorizon`, `clarityLevel`, `engagementPriority`, and optional `problemNotes`.
- **Scoring & Explainability:**
  - Evaluates deterministic weighted signals for every catalog item.
  - Emits normalized fit score, recommendation tier (`Primary Fit`, `Supporting Fit`, `Exploratory Option`), human-readable `matchedFactors` tied directly to user selections, and product-first callouts when `TenantEase`, `Revio`, or `Cynbit Studio` overlap with requirements.
  - **Uncertainty Handling:** When users choose `"Not sure yet"` or low-clarity signals, the engine boosts discovery-oriented foundations (`AI Stack Integration` / `Full-Stack Development` / `Strategic Discovery` guidance), lowers certainty badges to `Exploratory`, and populates targeted `openQuestions` in the generated Blueprint.

---

## 5. API Contracts & Privacy Safeguards

1. **`GET /api/health`**
   - Returns `{ status: "ok", prototype: true, catalogServices: number, catalogProducts: number }`.
2. **`POST /api/blueprint/recommend`**
   - Accepts discovery input JSON, validates via Zod, executes `generateBlueprint(input)` server-side, and returns structured recommendations + formatted blueprint summary (or `insufficient-information` when signals are too sparse).
3. **`POST /api/blueprint/demo-inquiry`**
   - Accepts either a Guided Discovery + Contact payload or a Quick Inquiry payload.
   - Validates fields via Zod and returns a deterministic **Demo Receipt** (`demoMode: true`, `transmittedToCynbit: false`, `storedInDatabase: false`, `referenceId`, sanitized summary).
   - **Privacy Rule:** Inputs are processed in memory for the single HTTP response only—no database writes, no analytics tracking of PII, no third-party webhooks, and no simulated claims of live Cynbit delivery.

---

## 6. Accessibility, Responsive Design & Visual System

- **Theme Tokens:** Surface `#f7fafa`, elevated cards `#ffffff`, secondary containers `#f1f4f4`, primary deep teal `#006067`, hover `#007b83`, warm gold accents `#774e00` / `#ffddb3`, ink `#181c1d`.
- **Typography:** `Plus Jakarta Sans` (display/headings) and `Manrope` (UI & body) loaded via `next/font/google`.
- **Responsive & Accessible Behavior:** Single-column mobile step layout (`>=375px`, zero horizontal overflow), keyboard-navigable step controls and radio/checkbox cards, `aria-live` step status updates, clear focus rings, and a persistent non-official prototype banner.
