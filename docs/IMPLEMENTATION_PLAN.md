# Implementation Plan — Cynbit Blueprint

**Target Submission Deadline:** December 18, 2026, 7:38 AM IST  
**Strategy:** Lean, incremental delivery prioritizing a verified working product, deterministic logic, and clean documentation.

---

## Phase 0: Audit, Architecture & Foundation *(Completed)*

### Deliverables
- Read-only audit of `cynbit.in` (`/`, `/services`, `/products`, `/contact`) and reference screenshots (`docs/WEBSITE_AUDIT.md`).
- Feature scope and modular architecture specification (`docs/ARCHITECTURE.md`).
- Clean Git repository initialized at the project root on `main`.
- Minimal Next.js App Router + TypeScript strict + Tailwind CSS v4 + Zod + Vitest + Playwright setup with `GET /api/health` and Cynbit-inspired prototype shell.
- Passing baseline typecheck, unit test sanity check, and production build.

### Exit Criteria
- Only planning docs (`README.md`, `docs/WEBSITE_AUDIT.md`, `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION_PLAN.md`) and minimal working foundation exist.
- `npm run typecheck`, `npm run test`, and `npm run build` succeed cleanly.
- Meaningful Git commits recorded on `main`.

---

## Phase 1: Core Frontend, Recommendation Engine & API *(Completed)*

### Deliverables
1. **Grounded Catalog & Domain Types (`src/data/catalog.ts`, `src/types/blueprint.ts`)**
   - Full verified service catalog (AI Automation Suite, Custom IT & Cloud Solutions, Growth Engineering) and SaaS suite (`Cynbit Studio`, `TenantEase`, `Revio`), plus discovery options and uncertainty markers.
2. **Deterministic Recommendation Engine (`src/lib/recommendation/engine.ts`)**
   - Multi-factor scoring across goals, starting state, adaptive signals, scale, and optional keyword hints.
   - Explainable `matchedFactors`, product-vs-custom guidance, and `openQuestions` for uncertain inputs.
3. **Structured Blueprint Builder & Exporter (`src/lib/blueprint/formatter.ts`)**
   - Generates structured executive brief aligned with Cynbit's verified 6-step delivery model, plus safe `.md` and `.json` download outputs and clipboard copy.
4. **Shared Zod Validation & API Routes (`src/lib/validation/blueprint.ts`, `src/app/api/blueprint/*`)**
   - `POST /api/blueprint/recommend` for server-validated blueprint generation.
   - `POST /api/blueprint/demo-inquiry` for safe, stateless demonstration submission receipts (`transmittedToCynbit: false`).
5. **Interactive `"The Blueprint"` UI (`src/components/*`, `src/app/page.tsx`)**
   - Mode toggle: **Guided Discovery** (4-step adaptive wizard) vs **Quick Inquiry** (streamlined 5-field alternative + context chips).
   - URL query context launcher (`?service=`, `?product=`, `?track=`, `?mode=quick`) + interactive service/product entry strip demonstrating context preservation.
   - Explicit uncertainty paths (`"I'm not sure yet"`), explainable recommendation cards, blueprint review panel, export controls, and safe demo receipt view.

### Acceptance Criteria
- Completing the guided discovery flow produces deterministic, reproducible recommendations grounded strictly in verified Cynbit offerings with visible reasoning.
- Selecting `"I'm not sure yet"` yields an exploratory discovery recommendation and clarifying questions without errors or empty states.
- Switching to `Quick Inquiry` works independently without forcing the wizard, and URL context pre-populates the corresponding track/service/product.
- Invalid API requests return structured `400` Zod validation errors; demo inquiry submission never writes PII to disk/DB or contacts Cynbit.
- Users can preview and download a clean `.md` and `.json` project brief.

---

## Phase 2: Testing, Accessibility, Mobile Experience & Polish *(Completed)*

### Deliverables
1. **Vitest Suite (`tests/unit/`)**
   - Catalog integrity checks (no pricing/guarantees, verified names).
   - Recommendation engine unit tests (AI automation scenarios, legacy migration/cloud scenarios, SaaS fit for `Revio` / `TenantEase` / `Cynbit Studio`, ambiguity/uncertainty cases, determinism).
   - Zod validation & API route handler tests (valid, malformed, boundary inputs, safe demo response flags).
   - Markdown/JSON formatter tests.
2. **Playwright E2E Suite (`tests/e2e/`)**
   - Full guided discovery journey through blueprint generation, `.md` download trigger, and demo inquiry receipt.
   - Ambiguous / `"Not sure yet"` journey.
   - Quick inquiry alternative journey.
   - Context preservation via URL query parameters (`?service=...`, `?product=...`).
   - Mobile (`375×812`) layout and zero horizontal overflow assertion.
3. **Accessibility & Visual Polish**
   - Keyboard navigation across steps, buttons, and selectable cards; clear focus indicators; ARIA labels/live regions; color contrast review against Cynbit palette.
   - Responsive spacing and sticky header clearance polish.

### Acceptance Criteria
- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, and `npm run build` all pass cleanly with zero skipped assertions.
- Zero horizontal overflow at `375×812` mobile viewport; full interactive flows are usable via keyboard alone.

---

## Phase 2.5: Premium Experience & Advanced Product Enhancement *(Completed)*

### Deliverables
- Formalized Cynbit-inspired design tokens, reduced-motion transitions, and `@media print` executive report stylesheet.
- Animated SVG/CSS architectural hero visualization (`ArchitecturalHero.tsx`).
- Live Blueprint Summary side panel / mobile disclosure with completeness tracking and GOV.UK-style edit links (`LiveSummaryPanel.tsx`, `completeness.ts`).
- Dynamic conceptual solution architecture projections with interactive node inspection (`ArchitectureDiagram.tsx`, `architecture.ts`), personalized 5-stage roadmap (`RoadmapTimeline.tsx`, `roadmap.ts`), and conditional automation capacity calculator (`ImpactEstimator.tsx`, `estimator.ts`).
- Dedicated `/evaluation` route with interactive Before/After comparison and 24-scenario benchmark harness (`evaluation/runner.ts`), plus opt-in non-sensitive draft recovery (`draftStorage.ts`).

---

## Phase 3: Deployment & Technical Report *(Completed — `v1.0.0`)*

### Deliverables
1. **Repository Hygiene & GitHub Push**
   - Clean commit history, accurate `README.md` with local setup, test commands, and live links.
2. **Public Deployment (Vercel)**
   - Deployed `v1.0.0` to `https://cynbit-blueprint-one.vercel.app` and verified `GET /api/health`, Guided Discovery, Quick Inquiry, and `.md`/`.json` downloads publicly without authentication.
3. **Technical Report, Demo & Interview Guides**
   - Comprehensive report (`docs/TECHNICAL_REPORT.md` & `docs/TECHNICAL_REPORT.pdf`), demo walkthrough (`docs/DEMO_GUIDE.md`), and technical defense Q&A (`docs/INTERVIEW_GUIDE.md`).

---

## Phase 4 & Phase 4.2: Cinematic 3D Experience, Scroll Storytelling & Performance Polish *(Completed — `v1.1.0`)*

### Deliverables
1. **Full-Bleed Three.js 3D Hero & Telemetry HUD (`HeroCanvas3D.tsx`, `ArchitecturalHero.tsx`):**
   - Atmospheric obsidian-teal 3D WebGL scene with rotating isometric nodes, orbital teal/gold halos, `CatmullRomCurve3` particle conduits, pointer camera parallax, domain track presets, offscreen `IntersectionObserver` suspension, WebGL disposal, and lightweight `< 640px` / reduced-motion orbital SVG fallback.
2. **GSAP `ScrollTrigger` Storytelling (`StorytellingPipeline.tsx`, `Navbar.tsx`):**
   - Sticky navbar scroll progress indicator (`scaleX`), vertical scrubbed SVG conduit spine draw, opposing horizontal stage entrances, parallax backdrop, and lazy viewport-gated desktop dynamic loading (`IntersectionObserver`) preserving contrast (`100` Accessibility).
3. **Motion System & 6-Tile Interactive Capabilities Bento (`MotionProvider.tsx`, `MotionFeatureBoundary.tsx`, `InteractiveBentoShowcase.tsx`):**
   - Global `Motion: On / Off` toggle alongside `prefers-reduced-motion`, isolated `LazyMotion` strict boundaries, animated context packet flow, replayable score factors, interactive INR estimator bar demo, and assembling brief previews.
4. **Workspace Overhaul, Dark Blueprint Canvas & 90-Second Reviewer Tour (`BlueprintWorkspace.tsx`, `ArchitectureDiagram.tsx`, `ReviewerTour.tsx`, `EvaluationScenarioExplorer.tsx`):**
   - Dark studio workspace bar, high-contrast obsidian recommendation match highlight, dark engineering architecture canvas (`#051f23`) with zoom (`85%`–`120%`), reset, fullscreen `Escape` modal, linked edge pulses, and an 8-beat interactive tour tied to real backend recommendations.
5. **Final `v1.1.0` Optimization, Release Merge & Live Production Verification:**
   - Slashed mobile TBT (`1,590 ms -> 400 ms`) and mobile JS (`1,368 KB -> 702 KB`) by excluding Three.js & GSAP below `640px` and removing compositor blur overhead, achieving `90 / 100 / 100 / 100` on `/` desktop and mobile and `100 / 100 / 100 / 100` on `/evaluation`.
   - Verified `31` Vitest tests, `14` Playwright desktop/mobile + `@axe-core/playwright` journeys, updated docs + regenerated `docs/TECHNICAL_REPORT.pdf`, merged `enhancement/cinematic-experience` -> `main`, tagged **`v1.1.0`** (keeping `v1.0.0` preserved), and smoke-tested live production on Vercel (`https://cynbit-blueprint-one.vercel.app`).
