# Cynbit Blueprint — Full Stack Developer Intern Assessment Technical Report

> **Assessment Notice:** This report documents **Cynbit Blueprint — Intelligent Project Discovery & Requirement Builder**, an independent technical assessment prototype inspired by [cynbit.in](https://cynbit.in/). It is **not** an official Cynbit Technologies product, transmits zero inquiries to Cynbit, stores no personal data on any server, and invents no commercial pricing or contractual commitments.

---

## 1. Executive Summary

During Cynbit Technologies' Full Stack Developer Intern assessment challenge (*analyze Cynbit's existing website from user and developer perspectives, identify one meaningful improvement, and implement a working prototype*), a focused read-only audit of `https://cynbit.in/`, `/services`, `/products`, and `/contact` revealed a core conversion and scoping bottleneck inside Cynbit's `"The Blueprint."` contact workflow:

1. **Generic Contact Form Friction:** Prospective clients land on a 5-field inquiry form (`fullName`, `email`, optional `company`, plain-text `industry`, and an unstructured `message` textarea) without guidance across Cynbit's 12 technical services or 3 proprietary SaaS products (`Cynbit Studio`, `TenantEase`, `Revio`).
2. **Dropped Originating Product/Service Context:** Clicking *Schedule Tour* on `TenantEase` or *Audit Reputation Architecture* on `Revio` on `/products` scrolls to `#inquiry`, where `Studio` remains selected by default; clicking *Speak to an architect* opens plain `/contact` with no carried product parameter. On `/services`, track drawers omit sub-service pre-selection.

**Cynbit Blueprint** addresses both barriers by upgrading `"The Blueprint."` into an optional, adaptive 4-step project discovery experience powered by Next.js App Router, strict TypeScript, Zod validation, and a deterministic, explainable rule engine — alongside a preserved 5-field Quick Inquiry tab that respects carried URL context. Verified outcomes include `30/30` passing unit/API tests (`5` Vitest files), `12/12` passing Playwright desktop and mobile end-to-end checks (zero axe critical/serious violations and zero overflow across `320px–1440px`), `22/22` Top-1/Top-3 agreement and `24/24` status accuracy on our 24 pre-specified synthetic scenarios, and Lighthouse local lab scores of `100/100/100/100` (desktop) and `97/100/100/100` (mobile).

---

## 2. Existing Website Analysis

### Methodology & Scope
A strictly read-only inspection (DOM structure, Tailwind v4 styling tokens, navigation links, and `1440×900` / `375×812` viewports alongside the 7 provided reference screenshots) examined `https://cynbit.in/`, `/services`, `/products`, and `/contact`. No live inquiries were submitted and no private endpoints were probed.

### User-Perspective Findings
- **Homepage (`/`):** Strong editorial visual identity (*"The speed of a startup. The rigor of an enterprise."*, `#006067` deep teal, `#f7fafa` off-white canvas, Plus Jakarta Sans + Manrope). However, *Start discovery* and *Start discovery phase* route directly to plain `/contact` with no carried context. Below-fold Bento sections introduce *Custom IT infrastructure* (AI Automation, Software Dev, Cloud Systems, Technical SEO) and the *Proprietary SaaS suite* (`Cynbit Studio`, `Revio`, `TenantEase`).
- **Services (`/services`):** Presents 12 sub-services grouped into three tracks (`AI automation suite`, `Custom IT services`, `Digital marketing`). Track-level CTAs open slide-over drawers (`AI Suite Inquiry`, `IT Services Discovery`, `Growth Engineering`), while the 12 individual sub-service cards lack deep links or individual pre-selection.
- **Products (`/products`):** Showcases `Revio`, `TenantEase`, and `Cynbit Studio` with distinct sub-accents (purple `#7C3AED`, blue `#12629d`, teal `#006067`). However, clicking *Schedule Tour* (`TenantEase`) or *Audit Reputation Architecture* (`Revio`) scrolls to `#inquiry` where `Studio` (`Request Studio Demo`) stays selected, and *Speak to an architect* links to plain `/contact`.
- **Contact (`/contact`):** Houses `"Project Intelligence / The Blueprint."` — collecting `fullName`, `email`, optional `company`, optional plain-text `industry`, and required free-text `message`, with zero adaptive scoping or solution brief output.

### Developer-Perspective Findings
- **Visual Design Tokens:** Verified consistent styling conventions: surfaces `#f7fafa`, `#f1f4f4`, `#ffffff`, `#181c1d`; primary teal `#006067` / `#007b83`; restrained gold/amber `#774e00` / `#ffddb3`; rounded cards (`rounded-2xl` / `rounded-3xl`) and pill CTAs (`rounded-full`).
- **Minor DOM & Layout Observations:** On `/contact`, `<main>` was observed nested inside another `<main>`; in desktop `/services` reference frames, section headings pass tightly under the translucent navbar; and the top-bar `Join Us` pill triggers a newsletter subscription dialog (*"The Architect's Digest."*) rather than project onboarding.
- **Unverified Boundaries:** Backend email/CRM pipelines, live validation error messages, `/products` mobile viewport (`375×812`), and routes outside the four audited URLs remain outside our read-only boundary.

---

## 3. Problem Statement

The audit isolates three interconnected product gaps:
1. **Translation Burden on Exploratory Buyers:** Visitors experience operational problems (*"invoices take hours to key into spreadsheets"*, *"branch Google reviews go unanswered"*) rather than Cynbit catalog labels (*"LLM Automation"*, *"Revio"*). Generic textareas force non-technical visitors to write unstructured guesses, increasing clarification cycles for Cynbit architects.
2. **Product vs. Bespoke Build Ambiguity:** Prospects exploring custom web or AI services may already fit `TenantEase`, `Revio`, or `Cynbit Studio` before commissioning bespoke engineering.
3. **Silent Loss of Selection Intent:** When product or service triggers (`Schedule Tour`, `Audit Reputation Architecture`, `Speak to an architect`) fail to pass URL parameters or preserve card selection, high-intent buyers must repeat context manually—or abandon the inquiry.

---

## 4. Proposed Solution

**Cynbit Blueprint** upgrades `"The Blueprint"` section into an optional guided project discovery engine designed around three principles:

1. **Progressive Disclosure First:** Visitors choose freely via a WAI-ARIA `tablist` between **Guided Discovery** (interactive 4-step wizard) and **Quick Inquiry** (preserved 5-field message form). Decisive buyers with an existing RFP are never blocked behind mandatory steps.
2. **Grounded, Deterministic Advisory Intelligence:** Instead of unpredictable LLM hallucinations or invented pricing, all matching runs against the verified 12-service / 3-product catalog using deterministic additive weights, explicit `matchedFactors`, conflict explanation, and an `insufficient-information` readiness gate.
3. **End-to-End Context & Actionable Output:** Validated URL params (`?service=`, `?product=`, `?track=`, `?mode=`) flow cleanly across page entry, wizard Steps 1–4, Quick Inquiry, downloadable Markdown/JSON briefs, interactive conceptual diagrams, and `@media print` reports.

---

## 5. User Experience and Visual Design

- **Visual Alignment:** Built on shared CSS custom properties (`--cb-surface: #f7fafa`, `--cb-teal: #006067`, `--cb-gold-soft: #ffddb3`), `Plus Jakarta Sans` headings, `Manrope` body font, subtle card shadows, and rounded containers aligned with `cynbit.in`.
- **Animated Architectural Hero (`ArchitecturalHero.tsx`):** Lightweight inline SVG dashed data-flow animation (`.cb-flow-path`) connecting *Business Goals* & *Adaptive Signals* -> *Blueprint Engine* -> *Matched Fit* & *Architecture & Brief*, honoring `@media (prefers-reduced-motion: reduce)`.
- **Adaptive Discovery Wizard (`DiscoveryStep1–3.tsx`):** Icon-led objective cards (1–4 selections plus *"Not sure yet"*), domain dropdown, maturity cards, dynamic Step 2 radio/checkbox groups with *"Not sure"* fallbacks, automatic pruning when Step 1 changes, and `220ms` direction-aware step slide keyframes.
- **Live Blueprint Summary Panel (`LiveSummaryPanel.tsx`):** Sticky desktop sidebar and expandable mobile summary classifying every active requirement explicitly into *Answered*, *Marked Unknown*, and *Unanswered*, with direct step-edit shortcuts and completeness disclaimer.
- **Dynamic Conceptual Architecture & Node Inspector (`ArchitectureDiagram.tsx`):** Conditionally projected multi-stage flows with interactive click inspection revealing each node's *Purpose*, *Role in System*, *Linked User Requirement*, *Dependencies*, and *Assumptions to Confirm*.
- **Personalized Planning Roadmap (`RoadmapTimeline.tsx`):** Responsive 5-stage horizontal/grid timeline customizing Stage 3–5 milestones for SaaS configuration, bespoke development, or legacy migration without fabricating fixed timeframes.
- **Conditional Automation Impact Estimator (`ImpactEstimator.tsx`):** Revealed only when objectives or top match involve workflow automation; defaults to **INR (`₹`)** alongside **USD (`$`)** unit toggle (with zero silent FX conversion) and visual before/after effort bars strictly framed around user assumptions.
- **Printable Project Report (`PrintableBlueprintReport.tsx` + `globals.css`):** Native `@media print` rules (`.no-print`, `.print-only`, `.print-avoid-break`, A4 page sizing) automatically hidden whenever results are stale (`isBlueprintStale`).
- **Mobile Experience (`375×812` & `320px–1440px`):** Verified zero horizontal overflow, >= 44px touch targets, stacked conceptual flow cards, and responsive typography across viewports.

![Landing Hero and Interactive Workspace](./evidence/final/final-desktop-landing.png)

![Adaptive Wizard and Live Summary Panel](./evidence/final/final-desktop-wizard-summary.png)

![Dynamic Conceptual Architecture and Node Inspector](./evidence/final/final-desktop-architecture-roadmap.png)

---

## 6. Technical Architecture

### System Architecture & Request Data Flow

```text
Browser URL (?service / ?product / ?track / ?mode)
   │
   ▼
src/app/page.tsx (Next.js App Router SSR)
   ├── parseBlueprintSearchParams() [Zod URL validation + warning synthesis]
   ▼
BlueprintWorkspace (Client State & requestSeqRef Concurrency Guard)
   ├── Steps 1–3 Interactive Controls ──▶ computeRequirementSummary() & pruneAdaptiveSignals()
   ├── Opt-In Draft Sync ─────────────────▶ draftStorage.ts (localStorage v1, 24h TTL, PII stripped)
   │
   ├── POST /api/blueprint/recommend ─────▶ readBoundedJsonBody (<= 32 KB)
   │                                           └── discoveryInputSchema (Zod)
   │                                           └── generateBlueprint() -> architecture + roadmap
   │
   └── POST /api/blueprint/demo-inquiry ──▶ readBoundedJsonBody (<= 32 KB)
                                               └── demoInquirySchema (Zod + mode refine)
                                               └── Simulated DemoInquiryReceipt (transmittedToCynbit: false)
```

### Key Modules & Rationale
- **Next.js App Router & SSR Entry (`src/app/page.tsx`):** Guarantees deep links from marketing cards parse and validate query context cleanly on initial HTML render, with `key={contextSyncKey}` resyncing workspace state cleanly upon route param navigation.
- **Strict TypeScript (`src/types/blueprint.ts`) & Grounded Catalog (`src/data/catalog.ts`):** Fixes exact unions for the 12 `ServiceId` values, 3 `ProductId` values, and all Step 1–3 option enums. Includes automated catalog unit checks asserting no invented `$`/`₹`/guarantee strings exist in catalog copy.
- **Zod Validation & Bounded HTTP (`src/lib/validation/blueprint.ts`, `src/lib/validation/http.ts`):** Enforces request ceilings (`32,768` bytes -> HTTP `413`), malformed JSON handling (`400`), max array lengths (`1..4` objectives, `<= 8` selected recommendations), field character caps (`projectNotes <= 1200`), and mode-specific `.superRefine()` rules on `demoInquirySchema`.
- **Architecture Projection & Roadmap (`src/lib/blueprint/architecture.ts`, `roadmap.ts`):** Conditionally assembles workflow diagrams across product and service families and withholds diagrams cleanly on `insufficient-information`.
- **PII-Free Formatter & Safe Local Drafts (`src/lib/blueprint/formatter.ts`, `draftStorage.ts`):** Neutralizes Markdown control characters (`sanitizeUserTextForMarkdown`), omits user contact identity from `.md`/`.json`/print outputs, and prevents free-text fields (`projectNotes`, `currentTech`, `optionalBudgetNote`, `industryOther`) from ever entering `localStorage`.
- **Stateless Hosting & Security Headers (`next.config.ts`):** Zero external database or runtime secrets; configures `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`.

---

## 7. Recommendation Algorithm

`generateBlueprint()` in `src/lib/recommendation/engine.ts` implements a deterministic, inspectable weighted scoring pipeline (never a black-box ML or LLM model):

1. **Insufficient-Information Gate (`countMeaningfulSignals`):** Counts concrete Step 1 objectives (excluding `"unsure"`), non-`"not-sure"` industry/maturity, originating context, and active Step 2 adaptive choices. If concrete objectives equal `0` AND exploratory `primaryPainArea` is missing/`"not-sure"` AND total meaningful signals `< 2`, the engine returns `status: "insufficient-information"`, `primaryRecommendation: null`, `architecture.isReady: false`, and concrete clarifying questions.
2. **Additive Rule Signals (`addSignal`):**
   - **Step 1 Objectives:** Primary targets add `+46` to `+48` (e.g., `property-operations` adds `+48` `tenantease`, `+16` `full-stack-dev`, `+10` `backend-systems`; `reputation-management` adds `+48` `revio`, `+14` `ai-stack-integration`, `+12` `crm-automation`; `document-processing` adds `+46` `llm-automation`, `+18` `ai-stack-integration`, `+10` `backend-systems`).
   - **Exploratory Pain Fallback (when *"Not sure yet"* chosen):** Maps plain-language pain (`too-much-manual-work`, `customer-response-delays`, `software-scalability-limits`, `industry-operations-tool`) onto candidate offerings (`+28` to `+34` primary signals).
   - **Industry & Maturity Alignment:** E.g., `real-estate-property` adds `+18` to `tenantease`; `hospitality-retail-multilocation` adds `+16` to `revio`; `education-edtech` adds `+18` to `cynbit-studio`; `manual-spreadsheets` adds `+10` to `llm-automation` (plus `+12` to `tenantease` when paired with `property-operations`); `legacy-system` adds `+18` `legacy-migration`, `+10` `cloud-infrastructure`, `+10` `backend-systems`.
   - **Adaptive Step 2 Signals:** Domain-specific weights between `+8` and `+22` (e.g., `phone-voice` adds `+22` `ai-voice-agents`; `pdfs-invoices-forms` adds `+20` `llm-automation`; `multi-unit-rent-tracking` adds `+20` `tenantease`).
   - **Step 3 Scale & Priority Modifiers:** Team scale `51-200`/`200+` adds `+6` to active `backend-systems`/`cloud-infrastructure`; `product-over-custom` adds `+8` to SaaS candidates already scoring `>= 18`; `eliminate-manual-work` adds `+6` to active `llm-automation`/`autonomous-agents`.
   - **Advisory Originating Context:** Valid service/product URL context adds `+10` (`+6` for track) and sets `matchesContext = true`. If another offering still wins higher, `assumptionsAndUnknowns` records a plain explanation rather than overriding goals.
3. **Deterministic Ordering, Tie-Breaking & Complementary Selection:** Candidates with `rawScore > 0` sort by:
   `(1) b.rawScore - a.rawScore -> (2) b.factors.length - a.factors.length -> (3) matchesContext preference -> (4) catalogIndex`.
   Display scores normalize to `Math.min(100, rawScore)`. Complementary items require `rawScore >= 24` or `rawScore >= Math.floor(primary.score * 0.45)` (capped at 3).

### Worked Scoring Example (Verified Directly Against `engine.ts`)
Input (`Automated Document Handling` scenario):
- `objectives`: `["document-processing"]`, `industry`: `"fintech-financial"`, `maturity`: `"manual-spreadsheets"`, `adaptive`: `{ workflowBottleneck: "pdfs-invoices-forms", existingWorkspaceTools: "spreadsheets-email" }`, `teamScale`: `"11-50"`, `priority`: `"eliminate-manual-work"`, `entryContext`: none.
- **Step-by-step trace:**
  1. Signal check passes (`5` meaningful signals).
  2. `document-processing` objective -> `llm-automation +46`, `ai-stack-integration +18`, `backend-systems +10`.
  3. `manual-spreadsheets` maturity -> `llm-automation +10`.
  4. `pdfs-invoices-forms` bottleneck -> `llm-automation +20`.
  5. `spreadsheets-email` tools -> `llm-automation +10`.
  6. `eliminate-manual-work` priority (`rawScore > 0`) -> `llm-automation +6`.
- **Final Outcome:** `llm-automation` scores **92/100** (5 matched factors, `tier: "primary"`). Neither `ai-stack-integration` (18) nor `backend-systems` (10) clears `>= 24` or `>= floor(92 * 0.45) = 41`, so `llm-automation` stands cleanly as a focused primary match while injecting conditional node `04 Governance — Human Review & Exception Queue` because of `manual-spreadsheets` maturity.

---

## 8. Testing and Evaluation

### Automated Unit, API & E2E Suites
- **Vitest (`npm run test`):** `5` test files, `30` passing tests covering catalog verification, `/api/health`, recommendation correctness across services/SaaS/ties/conflicts/insufficient-info, `400`/`413` HTTP bounds, Zod schema pruning, conditional architecture nodes, customized roadmaps, INR/USD estimator math without silent FX conversion, live completeness classification, and sanitized `.md`/`.json` formatting.
- **Playwright (`npm run test:e2e`) + `@axe-core/playwright`:** `12` passing executions (`6` journeys across `desktop-chromium` and `mobile-chromium` Pixel 7) verifying end-to-end 4-step Guided Discovery, clickable architecture node inspector, live estimator recalculation, `@media print` brief visibility, `.md`/`.json` downloads, insufficient-info stale invalidation, opt-in `localStorage` draft restoration excluding `CONFIDENTIAL_NOTE_MUST_NOT_PERSIST`, `/evaluation` page interactive comparison, URL warning/Quick Inquiry carry-over, `320px..1440px` zero horizontal overflow, `prefers-reduced-motion`, keyboard interaction, zero console errors, and zero critical/serious axe violations. *(Playwright is configured with `workers: 1` after multi-worker runs revealed Windows local CPU timeout sensitivity.)*
- **Live Vercel Production Smoke (`https://cynbit-blueprint-one.vercel.app`):** Verified all `14` production checks cleanly without authentication: public `HTTP 200` on `/` and `/evaluation`, `GET /api/health`, `POST /api/blueprint/recommend` (`200`/`400`/`413`), `POST /api/blueprint/demo-inquiry` (`transmittedToCynbit: false`), URL context & warning fallback, all 3 demo scenarios, node inspector, 5-stage roadmap, INR/USD estimator, `.md`/`.json`/`@media print`, PII-free draft recovery, Quick Inquiry, `375×812` mobile zero overflow, and zero console/page errors.

### 24-Scenario Synthetic Benchmark (`/evaluation`)
All 24 test scenarios in `src/data/evaluation-scenarios.ts` had acceptable IDs and expected readiness locked prior to executing `runScenarioEvaluation()`:

| Benchmark Metric | Verified Outcome |
| :--- | :--- |
| Ready-Scenario Top-1 Agreement | **22 / 22 (100%)** *(Note: see documented broad-objective nuance in Scenario 9 & 14)* |
| Ready-Scenario Top-3 Agreement | **22 / 22 (100%)** |
| Status Classification (`ready` vs `insufficient-information`) | **24 / 24 (100%)** |
| Explainability Coverage | **100%** (matched factors on every match; >= 2 clarifying questions when insufficient) |
| Structured Completeness (7-Dimension Rubric) | **78% average** vs. **14% (`1/7`) structured baseline** on `/contact` |

*Critical Evaluation Caveats:*
1. **Scenario Agreement ≠ Production Accuracy:** Locked synthetic test profiles verify rule consistency; they do not prove conversion accuracy on real incoming leads.
2. **7-Dimension Rubric & Free-Text Tradeoff:** Measuring `1/7 (14%)` checks structured fields (`objectives`, `industry`, `maturity`, `adaptive`, `scale`, `timeline`, `priority`). Cynbit's existing `/contact` `message` `<textarea>` *can* capture arbitrary detail in prose when a buyer already knows what technical context to supply; Blueprint lowers that unprompted burden via optional structured steps.

### Local Lighthouse & Viewport Verification
Measured on local production build (`npx next start -p 3000`, Lighthouse `13.8.0`, simulated desktop/mobile throttling):
- **`/` Desktop:** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100** (`FCP 0.3s`, `LCP 0.3s`, `TBT 0ms`, `CLS 0`).
- **`/` Mobile:** Performance **97**, Accessibility **100**, Best Practices **100**, SEO **100** (`FCP 0.9s`, `LCP 0.9s`, `TBT 200ms`, `CLS 0`).
- **`/evaluation` Desktop:** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100** (`FCP 0.3s`, `LCP 0.3s`, `TBT 0ms`, `CLS 0`).
- *Lab Limitation:* Lighthouse simulated throttling reports lab timings rather than field Real User Monitoring (`INP` is not directly measured by Lighthouse).

---

## 9. Business Impact (Anticipated Outcomes)

Without claiming unmeasured production sales metrics, structured discovery introduces realistic operational benefits once integrated live:
- **Higher Product Self-Discovery:** Surfaces `TenantEase`, `Revio`, and `Cynbit Studio` upfront when buyers describe operational pain in plain language.
- **Reduced Presales Triage Effort:** Architects receive goal tags, maturity indicators, conceptual workflow nodes, unanswered questions, and tech-stack notes before the first discovery call.
- **Context Continuity Across Marketing Pages:** Eliminates dropped intent when transitioning from `/services` or `/products` to `/contact`.
- **Zero Conversion Friction for Ready Buyers:** Retaining Quick Inquiry prevents bounce among visitors who already prefer sending a direct short note or written brief.

---

## 10. Production Integration Proposal

If Cynbit Technologies adopts Blueprint on `cynbit.in` (without requiring any access to Cynbit's private infrastructure):
1. **Drop-in Contact Upgrade:** Mount `BlueprintWorkspace` inside `/contact`'s `"The Blueprint."` section cleanly alongside contact metadata and SLA notes.
2. **Product & Service Entry Wiring:** Update `/products` buttons (*Schedule Tour* -> `?product=tenantease`, *Audit Reputation Architecture* -> `?product=revio`, *Cynbit Studio* -> `?product=cynbit-studio`) and `/services` card links (`?service=<canonical-id>`) so context travels cleanly to `/contact` and `#inquiry`.
3. **Consent-Gated CRM Webhook:** Swap `/api/blueprint/demo-inquiry` for an authenticated backend handler forwarding both the user's contact message and optional exported JSON brief (`objectives`, `primaryRecommendation`, `openQuestions`, `currentTech`) with explicit consent checkboxes and server-side audit logging.

---

## 11. Limitations and Future Work

- **Deterministic Heuristic Scope:** Free-text `projectNotes` do not adjust candidate weights; broad objectives (`scale-cloud`, `search-conversion`) favor infrastructure unless accompanied by context params or specific Step 2 answers (Scenarios 9 and 14 rank `#2` / `#3` unless context is attached).
- **Synthetic & Lab Evidence Only:** All 24 scenarios and Lighthouse metrics reflect controlled testing prior to live pilot telemetry.
- **Simulation Boundary:** Demo submissions return `transmittedToCynbit: false` cleanly and store zero data.
- **Assistive Technology Audit Depth:** Automated `axe-core` and Playwright keyboard/focus tests pass, while full manual screen-reader navigation checks (NVDA/JAWS/VoiceOver) remain future pre-production polish.

---

## 12. Conclusion and Deliverables

| Deliverable | Path / Reference | Status |
| :--- | :--- | :--- |
| **Source Repository (GitHub)** | [`https://github.com/vikassingh-30/cynbit-blueprint`](https://github.com/vikassingh-30/cynbit-blueprint) | Public repository (`main`, `phase2-baseline`, release `v1.0.0`) |
| **Live Prototype URL (Vercel)** | [`https://cynbit-blueprint-one.vercel.app`](https://cynbit-blueprint-one.vercel.app) | Public HTTP `200`, live smoke suite passed |
| **Evaluation Route** | [`https://cynbit-blueprint-one.vercel.app/evaluation`](https://cynbit-blueprint-one.vercel.app/evaluation) | Verified live (`HTTP 200` + interactive comparison) |
| **Technical Report (Markdown & PDF)** | `docs/TECHNICAL_REPORT.md`, `docs/TECHNICAL_REPORT.pdf` | Authored & visually inspected (10 pages) |
| **Demo & Interview Guides** | `docs/DEMO_GUIDE.md`, `docs/INTERVIEW_GUIDE.md` | Authored & grounded in source |
| **Website Audit & Architecture Docs** | `docs/WEBSITE_AUDIT.md`, `docs/ARCHITECTURE.md` | Verified & maintained |

### Selected Engineering & UX References
- Nielsen Norman Group — *Progressive Disclosure*: `https://www.nngroup.com/articles/progressive-disclosure/`
- GOV.UK Design System — *Check Answers Pattern*: `https://design-system.service.gov.uk/patterns/check-answers/`
- Google web.dev — *Animations Guide*, *Motion Accessibility*, *Core Web Vitals*: `https://web.dev/articles/animations-guide`, `https://web.dev/learn/accessibility/motion`, `https://web.dev/articles/vitals`
- MDN Web Docs — *CSS Printing Media Queries*: `https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing`
