# Implementation Plan — Cynbit Blueprint

**Target Submission Deadline:** December 18, 2026, 7:38 AM IST  
**Strategy:** Lean, incremental delivery prioritizing a verified working product, deterministic logic, and clean documentation.

---

## Phase 0: Audit, Architecture & Foundation *(Completed)*

### Deliverables
- Read-only audit of `cynbit.in` (`/`, `/services`, `/products`, `/contact`) and reference screenshots (`docs/WEBSITE_AUDIT.md`).
- Feature scope and modular architecture specification (`docs/ARCHITECTURE.md`).
- Clean Git repository initialized at `C:\Dev\Cynbit-Blueprint` on `main`.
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

## Phase 3: Deployment & Technical Report

### Deliverables
1. **Repository Hygiene & GitHub Push**
   - Clean commit history, accurate `README.md` with local setup, test commands, and live link.
2. **Public Deployment (Vercel)**
   - Deploy `main` to Vercel and verify `GET /api/health`, Guided Discovery, Quick Inquiry, and `.md`/`.json` downloads on the live URL.
3. **Technical Report**
   - Concise submission report covering website audit findings, problem statement, architecture and deterministic engine design, implementation highlights, test verification results, and prototype limitations.

### Acceptance Criteria
- Public Vercel URL loads cleanly with zero console or server errors and demonstrates both Guided Discovery and Quick Inquiry safely.
- Repository, live URL, and technical report are complete and verified ahead of the December 18, 2026 submission deadline.
