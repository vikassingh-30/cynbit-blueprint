# Cynbit Blueprint — Technical Interview & Architecture Defense Guide

> **Purpose:** Beginner-friendly conceptual explanations paired with **22 source-grounded technical interview questions & answers** so you can clearly explain, justify, and defend every engineering choice in **Cynbit Blueprint** during technical reviews.

---

## Part 1 — Plain-Language System Walkthrough

### 1. What Problem Does Cynbit Blueprint Solve?
During a read-only audit of `cynbit.in`, two concrete buyer friction points stood out in the existing customer journey:
1. **Unstructured `/contact` ("The Blueprint.") form:** It captures `Full Name`, `Email`, optional `Company`, plain-text `Industry`, and an open `Your Message` textarea. Non-technical buyers who know their pain (*"staff spend hours re-keying PDFs"*, *"we can't keep up with multi-branch reviews"*) must translate business pain into Cynbit's 12 services or 3 SaaS products (`Cynbit Studio`, `TenantEase`, `Revio`) without guidance.
2. **Dropped context across pages:** On `cynbit.in/products`, clicking *Schedule Tour* on `TenantEase` or *Audit Reputation Architecture* on `Revio` scrolls to `#inquiry` while `Studio` stays selected by default, and clicking *Speak to an architect* routes to plain `/contact` with zero carried product context. Similarly, `/services` opens track drawers rather than pre-selecting individual sub-services.

**Cynbit Blueprint** solves this by upgrading `"The Blueprint"` into an **optional 4-step Guided Discovery workspace** that translates plain business problems into tailored service/SaaS recommendations, conceptual workflow architecture, planning stages, and exportable briefs — while preserving a **5-field Quick Inquiry tab** and validating `?service=`, `?product=`, `?track=`, and `?mode=` URL context across both modes.

---

### 2. How Frontend and Backend Communicate
The Next.js App Router cleanly splits rendering and server computation:
- **Initial SSR context parsing (`src/app/page.tsx`):** The server component reads incoming URL `searchParams`, runs `parseBlueprintSearchParams()` from `src/lib/validation/blueprint.ts` (rejecting unknown IDs with user-visible warnings while preserving valid service/product/track presets and mode switching), and initializes `BlueprintWorkspace`.
- **Client Wizard State (`src/components/BlueprintWorkspace.tsx`):** Steps 1–3 run interactively in React (`input` state, live `computeRequirementSummary()`, and opt-in draft saving).
- **API Endpoints:**
  - `POST /api/blueprint/recommend` (`src/app/api/blueprint/recommend/route.ts`): Enforces a 32 KB body ceiling (`readBoundedJsonBody`), validates `DiscoveryInput` via `discoveryInputSchema`, executes `generateBlueprint()` on the server, and returns `{ blueprint }` (HTTP `200`) or structured `400` / `413` / `500` errors without leaking stack traces.
  - `POST /api/blueprint/demo-inquiry` (`src/app/api/blueprint/demo-inquiry/route.ts`): Enforces 32 KB ceiling, validates `demoInquirySchema` (quick or guided mode), and returns an explicit simulated `DemoInquiryReceipt` with `demoMode: true`, `transmittedToCynbit: false`, `storedInDatabase: false`.
  - `GET /api/health` (`src/app/api/health/route.ts`): Reports prototype status (`prototype: true`, `officialService: false`) and grounded catalog counts (`12` services, `3` products).

---

### 3. How the Recommendation Algorithm Works
Implemented in `src/lib/recommendation/engine.ts` (`generateBlueprint()`), the engine evaluates all 15 grounded offerings (12 services + 3 SaaS products) using transparent additive rules:
1. **Insufficient-Information Gate:** Before scoring, `countMeaningfulSignals()` checks concrete objectives, industry, maturity, entryContext, and adaptive signals. If `concreteObjectives.length === 0` and exploratory `primaryPainArea` is empty or `"not-sure"` and `meaningfulSignals < 2`, it returns `status: "insufficient-information"` with clarifying questions instead of guessing a service.
2. **Weighted Signal Accumulation (`addSignal`):** Points and human-readable `factors` are added across:
   - **Step 1 Objectives** (`+46` to `+48` primary alignments; `+10` to `+20` supporting links).
   - **Exploratory Pain Fallback** (`+28` to `+34` when the buyer chose *"Not sure yet"* in Step 1 and picked a plain-English pain in Step 2).
   - **Industry & Maturity Alignment** (e.g., `real-estate-property` adds `+18` to `tenantease`; `hospitality-retail-multilocation` adds `+16` to `revio`; `education-edtech` adds `+18` to `cynbit-studio`; `manual-spreadsheets` boosts `llm-automation` `+10`).
   - **Adaptive Step 2 Signals** (channels, repetitive volume, document bottlenecks, existing workspace tools, platform surface, infrastructure posture, property/reputation/learning/growth scope).
   - **Step 3 Scale & Priority Modifiers** (e.g., `51-200`/`200+` scale boosts active `backend-systems`/`cloud-infrastructure` by `+6`; `product-over-custom` adds `+8` to qualifying SaaS matches with `rawScore >= 18`).
   - **Advisory Entry Context (`+10` for service/product, `+6` for track):** Treated strictly as a preference, not an override; if another candidate scores higher, `assumptionsAndUnknowns` transparently explains why.
3. **Deterministic Ranking & Tie-Breaking:** Candidates with `rawScore > 0` are sorted strictly by:
   `(1) highest rawScore -> (2) more matchedFactors -> (3) matchesContext === true -> (4) original catalogIndex`.
   Normalized score is capped at `Math.min(100, rawScore)`. Offerings scoring `>= 24` or `>= floor(primary.score * 0.45)` qualify as up to 3 complementary recommendations.

---

### 4. Why Deterministic Rules Were Chosen Instead of an LLM
- **Predictability & Inspectability:** Every score has an exact audit trail of `matchedFactors` computed identically on repeated runs.
- **No Hallucinations or Compliance Risk:** Never invents Cynbit prices, timelines, unverified integrations, or fictional capabilities.
- **Zero External Cost / Latency / Quota:** Runs locally inside the Node.js route handler with zero paid API keys, rate limits, or third-party AI vendor lock-in.
- **Safety on Sparse Inputs:** Easily enforces deterministic readiness thresholds (`insufficient-information`) rather than smoothly hallucinating confident advice when signals are missing.

---

### 5. How Adaptive Questions & Input Pruning Work
1. `getActiveAdaptiveGroups()` in `src/lib/validation/blueprint.ts` determines which Step 2 fieldsets to render based on Step 1 objectives, `entryContext`, `industry`, and `maturity` (e.g., `lead-automation`/`voice-support` -> `support-leads`; `document-processing`/`embed-ai` -> `documents-ai`; `property-operations` or `real-estate-property` or TenantEase context -> `property`; `unsure` -> `exploratory`).
2. Whenever a user changes Step 1 inputs (`applyCleanInput()` in `BlueprintWorkspace.tsx`), `pruneAdaptiveSignals()` strips away adaptive fields belonging to groups that are no longer active. This prevents leftover hidden answers from corrupting later scores or exports.

---

### 6. How Architecture Diagrams Are Generated
`projectSolutionArchitecture()` in `src/lib/blueprint/architecture.ts` maps the validated `DiscoveryInput`, `primaryRecommendation`, `complementaryRecommendations`, and `status` onto curated, solution-family workflows (including `llm-automation`, `autonomous-agents`, `ai-voice-agents`, `ai-stack-integration`, `tenantease`, `revio`, `cynbit-studio`, `full-stack-dev`, `backend-systems`, `cloud-infrastructure`, `legacy-migration`, and growth tracks).
- Crucially, **nodes change conditionally** on real answers: for example, `llm-automation` only injects `04 Governance — Human Review & Exception Queue` when `clarity === "early-idea"` or `maturity === "manual-spreadsheets"`; if `complementary` contains `ai-stack-integration` or `backend-systems`, downstream sync nodes include those integrations.
- On `insufficient-information`, `isReady: false` withholds a diagram rather than showing misleading generic boxes.
- Clicking any node in `ArchitectureDiagram.tsx` updates local `selectedNodeId` state and drives an inspector panel (`Purpose`, `Role in System`, `Linked User Requirement`, `Dependencies`, `Assumptions to Confirm`).

---

### 7. How Zod Validates Both URL & API Inputs
All enums, bounds, string lengths, and schemas live in `src/lib/validation/blueprint.ts`:
- `discoveryInputSchema` restricts `objectives` to `1..4`, enforces valid enum literals, caps `industryOther` (`<= 80`), `currentTech` (`<= 180`), `optionalBudgetNote` (`<= 100`), `projectNotes` (`<= 1200`), and validates optional `entryContext`.
- `demoInquirySchema` adds `.superRefine()` so `quick-inquiry` mode mandates `message.trim().length >= 10`, whereas `guided-discovery` relies on optional custom notes plus the structured summary.
- `readBoundedJsonBody()` in `src/lib/validation/http.ts` enforces a `32_768`-byte request limit (returning `413` early on `content-length` or streaming text length) before calling `JSON.parse()` (returning `400` cleanly on malformed JSON).

---

### 8. How Stale Responses & Stale Exports Are Prevented
Cynbit Blueprint prevents two distinct classes of staleness in `src/components/BlueprintWorkspace.tsx`:
1. **Stale In-Flight Async Responses:** `requestSeqRef.current` increments on every `runRecommendationRequest()`. When `fetch` resolves or rejects, responses whose `seq !== requestSeqRef.current` are ignored so slow earlier network responses cannot overwrite newer selections.
2. **Stale Displayed Results After Edits:** When a blueprint resolves, `blueprintFingerprint` records `JSON.stringify(payloadInput)`. On subsequent edits, `currentFingerprint = JSON.stringify(input)`. Whenever `blueprint !== null && blueprintFingerprint !== currentFingerprint`, `isBlueprintStale` becomes `true`, hiding export buttons (`Download .md`, `Download .json`, `Copy Brief`), disabling `Print / Save PDF`, hiding `PrintableBlueprintReport`, and displaying an alert prompting **Regenerate Blueprint**.

---

### 9. How Privacy & Security Are Maintained
- **Explicit Non-Transmission:** `/api/blueprint/demo-inquiry` neither dispatches emails nor stores submissions in any database; it returns only an in-memory receipt with `transmittedToCynbit: false` and `storedInDatabase: false`.
- **Opt-In PII-Free Local Drafts (`src/lib/blueprint/draftStorage.ts`):** `localStorage` (`cynbit_blueprint_discovery_draft_v1`, 24-hour TTL, strict Zod validation on load) is strictly opt-in and **explicitly excludes** `industryOther`, `currentTech`, `optionalBudgetNote`, `projectNotes`, and all contact fields.
- **PII-Free Exports & Markdown Sanitization (`src/lib/blueprint/formatter.ts`):** `formatBlueprintMarkdown()` and `formatBlueprintJson()` exclude contact names/emails/companies and escape Markdown syntax characters (`sanitizeUserTextForMarkdown`) to prevent formatting injection.
- **HTTP Security Headers (`next.config.ts`):** Applies `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`.

---

### 10. How Automated Testing Works
- **Vitest (`npm run test`):** Tests grounded catalog & `/api/health`, deterministic scoring rules, tie-breaking, insufficient-information boundary, conditional architecture nodes, customized 5-stage roadmaps, automation estimator bounds & non-FX INR/USD formatting, live completeness classification, adaptive input pruning, Zod/400/413 HTTP bounds, and Markdown/JSON export sanitization.
- **Playwright (`npm run test:e2e`) + axe-core:** Runs end-to-end tests across Desktop Chrome and Mobile Pixel 7 against a built Next.js production server (`npx next start -p 3000`): full 4-step Guided Discovery -> clickable node inspector -> roadmap -> live INR estimator recalculation -> `@media print` visibility -> `.md`/`.json` download verification -> stale invalidation -> opt-in `localStorage` draft recovery excluding free-text notes -> `/evaluation` page check -> URL context/warning & Quick Inquiry -> `320px..1440px` zero overflow -> `prefers-reduced-motion` animation disabling -> keyboard tablist & checkbox interaction -> `axe-core` critical/serious violation checks.

---

### 11. How Deployment Works
The app is completely stateless (zero DB connections, zero runtime secrets, zero paid API keys). `npm run build` compiles statically pre-rendered pages (`/evaluation`) and dynamic Next.js route handlers (`/`, `/api/blueprint/recommend`, `/api/blueprint/demo-inquiry`, `/api/health`) compatible with free-tier Vercel serverless deployment.

---

### 12. Trade-offs & Limitations
- **Deterministic Rules vs. Natural Language Understanding:** Arbitrary free-text `projectNotes` are carried verbatim into the brief without semantic scoring; multi-service broad goals (`scale-cloud`, `search-conversion`) can rank generalist infrastructure higher unless refined by context or adaptive signals.
- **Synthetic Benchmark vs. Live Field Telemetry:** Our 24-scenario benchmark evaluates locked synthetic test expectations (`22/22` Top-1/Top-3 on ready scenarios, `24/24` status accuracy), not live customer conversion outcomes.
- **Assumed Impact Calculator:** Models only user-supplied gross hours recovered — never guaranteed financial savings or ROI.

---

### 13. Phase 4.2 Interactive 3D Hero, Scroll Storytelling & Mobile Performance (`v1.1.0`)
- **Progressive WebGL Hero (`HeroCanvas3D.tsx` & `ArchitecturalHero.tsx`):** Desktop viewports (`window.innerWidth >= 640`) schedule Three.js (`three`) initialization via `requestIdleCallback` (with `650ms` timeout / `300ms` fallback) over an always-rendered SVG orbital topology (`#041b1e` cosmos surface). `HeroCanvas3D.tsx` renders 3 geometric solution nodes connected by 32-segment `CatmullRomCurve3` pipes, dual orbiting `TorusGeometry` rings, and 96 ambient points, pausing its `requestAnimationFrame` loop via `IntersectionObserver` (`threshold: 0.05`) and `visibilitychange`, handling `webglcontextlost`, and disposing every geometry/material/renderer on unmount.
- **Lazy-Loaded GSAP Scroll Storytelling (`StorytellingPipeline.tsx`, `InteractiveBentoShowcase.tsx`, `gsapConfig.ts`):** GSAP `ScrollTrigger` is dynamically imported via `await import("@/lib/motion/gsapConfig")` only when desktop sections (`>= 640px`) enter within `rootMargin: "260px"`, animating container slides and SVG conduit spine drawing (`strokeDashoffset`) while preserving `opacity: 1` so text never drops below contrast thresholds.
- **Strict Motion Boundaries & Toggle (`MotionProvider.tsx`, `MotionFeatureBoundary.tsx`):** Uses `useSyncExternalStore` to synchronize OS `(prefers-reduced-motion: reduce)` and the navbar **Motion: On / Off** toggle (`data-motion="reduced"`), wrapping interactive surfaces in `<MotionConfig reducedMotion={prefersReducedMotion ? "always" : "user"}>` and `<LazyMotion features={domAnimation} strict>`.

---

## Part 2 — 27 Technical Interview Questions & Grounded Answers

### 1. Why did you choose a Next.js App Router prototype instead of modifying or cloning the entire `cynbit.in` site?
Because the challenge is to identify and prototype one high-leverage product improvement responsibly. Replicating every marketing page or scraping/copying proprietary site code adds maintenance noise without improving discovery UX. Building an independent Next.js App Router prototype lets `"The Blueprint"` section run end-to-end with server route handlers, strict TypeScript validation, and testable modules while demonstrating exact URL integration (`ContextEntryStrip`) for `cynbit.in`.

### 2. What specific flaw on `cynbit.in` motivated context-aware URL entry?
During the read-only audit of `cynbit.in/products`, clicking **Schedule Tour** (`TenantEase`) or **Audit Reputation Architecture** (`Revio`) scrolled to `#inquiry`, where **Cynbit Studio** remained selected (`Request Studio Demo`), and **Speak to an architect** navigated to `/contact` with no URL context. Similarly, `/services` opened track drawers without pre-selecting sub-services. Carrying `?service=`, `?product=`, `?track=`, and `?mode=` through `parseBlueprintSearchParams()` solves this context loss directly.

### 3. Wait—why treat `?product=` or `?service=` as an advisory preference (`+10` points) rather than forcing that recommendation?
If a visitor clicks `?product=tenantease` out of curiosity, completes Step 1–3 describing an automated PDF invoice extraction pipeline for a fintech team (`document-processing`, `llm-automation` `+46` + `+20` + `+10`), forcing `TenantEase` would misguide the customer and hurt trust. Applying `+10` lets context tip close ties while allowing strong contradictory business goals to win cleanly—and `assumptionsAndUnknowns` explicitly explains why when another fit scored higher.

### 4. Walk through what happens when someone hits `/?service=not-a-real-service&mode=quick`.
`HomePage` awaits `searchParams` and passes them to `parseBlueprintSearchParams()`. `SERVICE_ID_VALUES` does not include `"not-a-real-service"`, so it pushes a human-readable warning into `warnings` (*'Unknown service parameter "not-a-real-service" was ignored.'*), leaves `entryContext` undefined instead of crashing or trusting arbitrary strings, and still honors valid `mode=quick`. `BlueprintWorkspace` receives `key={contextSyncKey}` so navigation links (`#context-entry`) cleanly re-initialize state.

### 5. Explain the two mechanisms you used to prevent stale data and race conditions in `BlueprintWorkspace.tsx`.
First, **network race protection**: `requestSeqRef.current` increments before `fetch("/api/blueprint/recommend")`; when the response arrives, if `seq !== requestSeqRef.current`, it is discarded so slower earlier requests never overwrite newer results. Second, **client stale-state invalidation**: `blueprintFingerprint` captures `JSON.stringify(payloadInput)` at generation time; `isBlueprintStale` triggers whenever `currentFingerprint !== blueprintFingerprint`, locking exports, hiding `PrintableBlueprintReport`, and requiring regeneration.

### 6. Why did you place recommendation scoring inside `POST /api/blueprint/recommend` instead of purely client-side?
While scoring is fast TypeScript logic, executing it behind a Next.js route handler enforces real API boundary checks (`readBoundedJsonBody` with `32 KB` limit + Zod validation), protects domain rules behind an extensible server contract (allowing future live Cynbit CRM lookup or telemetry without breaking clients), and mirrors production form architecture.

### 7. What happens if an attacker posts a 5 MB JSON payload or malformed JSON to `/api/blueprint/recommend`?
`readBoundedJsonBody()` in `src/lib/validation/http.ts` checks both the `content-length` header and actual UTF-8 `Buffer.byteLength` after reading text against `MAX_BLUEPRINT_REQUEST_BYTES` (`32_768` bytes). Oversized payloads immediately return **HTTP `413`** with a structured JSON error; invalid JSON syntax returns **HTTP `400`** (*"Malformed JSON request body."*) without leaking stack traces.

### 8. How does Zod validate `Quick Inquiry` differently from `Guided Discovery` on `/api/blueprint/demo-inquiry`?
Both modes share `demoInquirySchema`, which validates `fullName` (`2..100`), `email` (email regex, `<= 160`), optional `company`/`industry`, and bounded `selectedRecommendations` (`max(8)`). A Zod `.superRefine()` hook checks if `value.mode === "quick-inquiry"` and requires `message.trim().length >= 10` (raising a custom field error on `message`), because Quick Inquiry lacks the structured objective/constraint payload of Guided Discovery.

### 9. How does your engine handle a user who selects "Not sure yet" everywhere?
`countMeaningfulSignals()` counts concrete objectives, non-`"not-sure"` industry/maturity, entryContext, and valid adaptive answers. When concrete objectives are zero, exploratory `primaryPainArea` is absent or `"not-sure"`, and total signals are `< 2`, `generateBlueprint()` short-circuits before scoring and returns `status: "insufficient-information"`, `primaryRecommendation: null`, `architecture.isReady: false`, and concrete clarifying `openQuestions`.

### 10. Explain your tie-breaking order in `engine.ts` and why it matters.
Scored candidates (`rawScore > 0`) sort by: (1) descending `rawScore`, (2) descending `matchedFactors.length`, (3) `matchesContext` boolean (`entryContext` match breaks ties first), and (4) `catalogIndex`. Without explicit secondary keys, JavaScript sort outcomes across equal scores could silently depend on object creation order; with this 4-tier comparator, repeated runs are 100% deterministic.

### 11. Why did Scenarios 9 (`Backend Systems`) and 14 (`Performance Ads`) miss Top-1 in your 24-scenario benchmark?
Because objective scoring assigns broad weights before Step-2 sub-options: under `scale-cloud` (`+44 cloud-infrastructure`, `+26 backend-systems`), adding `infraState` / `platformSurface` (`api-backend-only` `+20`) can still leave `backend-systems` behind `cloud-infrastructure` (`Top-2`), and under `search-conversion` with paid ads (`+40 technical-seo`, `+32 crm-automation`, `+14 performance-ads`), `paid-acquisition-crm` gives `performance-ads` `+18` and `crm-automation` `+14`, putting `performance-ads` at rank `#3` (`32` pts vs `crm-automation`'s higher total). We documented these honestly on `/evaluation` rather than tampering with expectations.

### 12. How do you ensure Step 2 doesn't keep stale hidden answers if the user goes back to Step 1 and switches goals?
Every Step 1 mutation flows through `applyCleanInput()` in `BlueprintWorkspace.tsx`, which recomputes `getActiveAdaptiveGroups(...)` and runs `pruneAdaptiveSignals(next.adaptive, nextGroups)`. Any Step-2 property belonging to a deactivated group (e.g., `propertyScope` when switching off real estate) is deleted immediately, matching how `generateBlueprint()` also prunes on the server.

### 13. What makes the conceptual architecture diagram truly dynamic rather than a static SVG with swapped titles?
`projectSolutionArchitecture()` uses conditional branching on actual inputs and complementary matches. For example, in `llm-automation`: (a) `01 Input Sources` changes title/requirement text when `existingWorkspaceTools === "crm-erp-api"`; (b) `04 Governance — Human Review & Exception Queue` is only pushed when `clarity === "early-idea"` or `maturity === "manual-spreadsheets"`; (c) `05 Target Delivery` adapts if `ai-stack-integration` or `backend-systems` is complementary; and (d) `insufficient-information` emits `isReady: false` with zero nodes.

### 14. Why use native `@media print` instead of server-side Puppeteer PDF generation or heavy client PDF libraries?
Server-side PDF libraries (`puppeteer`, `@react-pdf/renderer`, Chromium runtime) bloat bundle size, consume serverless memory limits on free-tier hosting, and introduce security surface. Native `window.print()` backed by `.print-only`, `.no-print`, and `.print-avoid-break` in `globals.css` plus `<PrintableBlueprintReport />` achieves crisp vector text, clean typography, and zero extra dependencies. Note that exporting the technical report (`docs/TECHNICAL_REPORT.pdf`) separately via Playwright at build/release time keeps the runtime bundle tiny.

### 15. How did you protect downloadable `.md` exports against Markdown injection or formatting breakage?
`sanitizeUserTextForMarkdown()` in `src/lib/blueprint/formatter.ts` normalizes `\r?\n+` to single spaces and escapes Markdown control characters (`\\`, `` ` ``, `*`, `_`, `{`, `}`, `[`, `]`, `(`, `)`, `#`, `+`, `-`, `!`, `|`, `>`). Verified by unit test: `"# Injected Heading\n[bad](...)"` escapes cleanly cleanly to `"\\# Injected Heading ..."` while omitting PII fields like `fullName` or emails by default.

### 16. How did you implement opt-in local draft recovery without leaking sensitive user data?
`src/lib/blueprint/draftStorage.ts` only writes when `saveDraftOptIn` is explicitly checked, uses `useSyncExternalStore` + custom `cb-draft-change` events cleanly without React hydration mismatch, enforces `version: 1` and a 24h `expiresAt` TTL validated via `nonSensitiveDraftPayloadSchema`, and uses a strict whitelist (`Pick<DiscoveryInput, ...>`) that **excludes** `industryOther`, `currentTech`, `optionalBudgetNote`, `projectNotes`, and all demo inquiry contact inputs. Verified in Playwright (`CONFIDENTIAL_NOTE_MUST_NOT_PERSIST`).

### 17. Why did you measure "14% vs. 78% completeness" carefully and what caveat must you disclose about Cynbit's existing `/contact` form?
The `14%` metric specifically measures **structured domain field capture** (`1` optional `industry` field out of `7` core scoping dimensions in our fixed rubric: objectives, industry, maturity, adaptive workflow scope, operational scale, timeline, priority). Crucially, we explicitly note in both `/evaluation` and docs that `/contact`'s `message` `<textarea>` *can* collect rich unstructured details in prose **if** a buyer already knows what architecture details to write; our tool structures unprompted discovery without discarding free-text entry.

### 18. Why does the Automation Impact Estimator default to INR without converting numbers when switching to USD?
Since Cynbit Technologies operates in India (Jaipur HQ verified on `cynbit.in`) alongside global clients, `INR (₹)` with realistic defaults (`₹500 INR/hr`, upper cap `50,000`) is natural for local teams while keeping `USD ($)` selectable. Changing the currency dropdown updates only the displayed currency code/format (`formatCapacityCurrency`) without silently multiplying/dividing by hardcoded FX rates, which avoids misleading currency inaccuracies; the UI disclosure explicitly notes gross capacity hours recovered do not constitute cash ROI.

### 19. How does `ArchitectureDiagram` reset selected nodes cleanly when a user regenerates with a different recommendation without triggering React `setState`-in-`useEffect` lint warnings?
Notice `<ArchitectureDiagram key={`${blueprint.generatedAtIso}-${blueprint.architecture.linearFlowSummary}`} ... />` in `BlueprintResultView.tsx`! Keying the component on the generation timestamp and flow summary tells React to cleanly remount `ArchitectureDiagram` with fresh `useState(architecture.nodes[0]?.id ?? "")` whenever a new blueprint is projected—idiomatic React with zero redundant effects.

### 20. How did you handle accessibility (`prefers-reduced-motion`, focus management, contrast, and semantic structure)?
- Skip link (`#main-content`) and `<main tabIndex={-1}>` plus step heading refs (`focusStepHeading` via `requestAnimationFrame`) move keyboard focus logically on step transitions.
- Top mode switcher uses full WAI-ARIA `role="tablist"` / `role="tab"` with `ArrowRight`/`ArrowLeft` keyboard switching.
- Step 1–2 option cards wrap native checkboxes/radios inside accessible `<fieldset>`/`<legend>` groups with `has-focus-visible:ring-2` styles and `>=44px` tap targets.
- `@media (prefers-reduced-motion: reduce)` disables CSS keyframes (`.cb-step-forward`, `.cb-step-backward`, `.cb-hero-enter`, `.cb-flow-path`) and resets `scroll-behavior: auto`. Verified via Playwright + `@axe-core/playwright`.

### 21. Why did parallel Playwright workers initially flake on Windows, and how do you distinguish test flakiness from product bugs?
Running 3 browser instances concurrently (`workers: 3`) against a single local Node server on Windows plus `html { scroll-behavior: smooth }` caused slow first-route evaluation (`>5s` default `expect` timeout) and frame-settlement stability timeouts (`30s`) while `--workers=1` passed the exact same tests in ~4–8s each with zero application changes. Setting deterministic `workers: 1` (plus `expect: { timeout: 10_000 }`) in `playwright.config.ts` resolves test environment contention without relaxing any assertions.

### 22. If Cynbit Technologies wanted to deploy Blueprint onto `cynbit.in` in production, how would you integrate it?
Keep the UI embeddable inside `cynbit.in/contact` (`"The Blueprint."` section) using progressive enhancement: wire product cards on `/products` (`?product=tenantease`, `?product=revio`, `?product=cynbit-studio`) and service cards on `/services` (`?service=...`) directly to `/contact?product=...#blueprint`, replace `/api/blueprint/demo-inquiry` with Cynbit's authenticated CRM/email handler (sending both structured JSON brief + customer notes upon explicit consent), and store opt-in telemetry to calibrate scoring weights using real discovery call outcomes.

### 23. How did you ship a Three.js 3D hero without hurting Lighthouse mobile performance or WebGL-disabled browsers?
In `ArchitecturalHero.tsx`, `HeroCanvas3D` is loaded via `nextDynamic(..., { ssr: false })` and is only mounted when `window.innerWidth >= 640`, `!prefersReducedMotion`, and idle scheduling fires (`requestIdleCallback` with `650ms` timeout). On mobile phones (`< 640px`), reduced-motion mode, or browsers without WebGL (`!probeCanvas.getContext("webgl2") && !probeCanvas.getContext("webgl")`), the user sees the crisp inline SVG orbital blueprint topology already rendered on SSR with zero WebGL main-thread cost. On desktop, `HeroCanvas3D.tsx` caps pixel ratio at `1.5`, pauses `requestAnimationFrame` via `IntersectionObserver` + `document.hidden`, and tracks all geometries, materials, and the `WebGLRenderer` in `disposables` for clean unmount cleanup.

### 24. How did you optimize Mobile Total Blocking Time (TBT) from 1,590 ms down to 400 ms cleanly in `v1.1.0`?
Three concrete changes eliminated mobile main-thread contention:
1. Replacing static `gsap` + `ScrollTrigger` imports in below-fold sections with `IntersectionObserver` (`rootMargin: "260px"`)-gated dynamic imports running only on `window.innerWidth >= 640`.
2. Code-splitting `StorytellingPipeline`, `InteractiveBentoShowcase`, and `ContextEntryStrip` via `nextDynamic` in `src/app/page.tsx`, shrinking mobile JS bytes (`702 KB` transferred on mobile Lighthouse) and splitting initial hydration work across chunks.
3. Removing heavy mobile hero `backdrop-blur` compositor passes in favor of solid dark translucency (`bg-[#041b1e]/72`) paired with CSS `.cb-hero-enter` keyframes on initial load instead of mounting GSAP synchronously in the hero.

### 25. You encountered an animation edge case where pulse packets stayed frozen on first render—what caused it and how was it fixed?
Inside `HeroCanvas3D.tsx`, `startTime` was initialized with `performance.now()` before `requestAnimationFrame(animate)` invoked its first callback. Under headless rendering or throttled startup frames, Chromium can pass a `raf` `now` timestamp slightly earlier than `performance.now()`, producing a negative `elapsedMs` and negative `t`, so `t * speed` in modulo math yielded a negative fractional `u` (or clamped outside `[0, 1)`) and triggered `Vector3`/curve errors or frozen particles. Clamping `elapsedMs = Math.max(0, now - startTime)` and wrapping `u = Math.min(0.9999, Math.max(0, ((t * speed + offset) % 1 + 1) % 1))` eliminated all frame-zero errors.

### 26. Why does GSAP `ScrollTrigger` animate `y`, `x`, and `scale` without fading sections from `opacity: 0`?
Lighthouse and `@axe-core/playwright` audit color contrast and visibility as soon as elements appear near the viewport. Animating from `opacity: 0` during fast scroll or headless snapshots causes intermediate semi-transparent frames to fail `color-contrast` audits (or leave content hidden if scroll events lag). Keeping `opacity: 1` and animating geometry cleanly (`y: 22`, `x: -34 / +34`, `scale: 0.97`, plus SVG `strokeDashoffset` on the central spine) delivers clear directional motion while achieving `100` Accessibility across desktop and mobile.

### 27. Why wrap Motion primitives in `<LazyMotion features={domAnimation} strict>` and `<MotionConfig>` inside `MotionFeatureBoundary.tsx`?
Standard `<motion.div>` bundles layout projection and gesture features (`domMax`) even for lightweight transitions. Using `LazyMotion` with `domAnimation` and `m` components restricts shipped features to lightweight DOM animations, `strict` prevents accidental full-bundle `motion.*` imports at compile/runtime, and wrapping the tree in `<MotionConfig reducedMotion={prefersReducedMotion ? "always" : "user"}>` automatically synchronizes Motion components with both OS `prefers-reduced-motion` and our manual navbar **Motion: On / Off** toggle (`MotionProvider.tsx`).
