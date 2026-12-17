# Architecture — Cynbit Blueprint (`v1.1.0`)

> **Prototype Notice:** Cynbit Blueprint is an independent technical assessment prototype inspired by Cynbit Technologies' public website (`cynbit.in`). API handlers process payloads statelessly in memory per request; simulated inquiries never transmit to Cynbit or save in a server database, and optional browser drafts save non-sensitive choices only.

---

## 1. System Objectives & Design Principles

1. **Solve the Contact Discovery Gap:** Transform Cynbit's existing `"The Blueprint."` section from a generic 5-field form into an optional, adaptive requirement builder while keeping a fast `Quick Inquiry` mode.
2. **Communicate Transformation Through Motion & 3D Architecture:** Visually illustrate **"From Business Ambition to Engineered Reality"** with an interactive Three.js 3D WebGL architectural topology, GSAP scroll storytelling, and live interactive capability previews while protecting mobile performance and accessibility.
3. **Deterministic & Explainable Intelligence:** Replace black-box LLM APIs with a transparent weighted rule engine grounded strictly in verified Cynbit capabilities (`12` services + `3` SaaS products).
4. **No Hallucinated Commitments & Lightweight Deployment:** Never invent pricing, fixed timelines, guarantees, or private backend details; run completely statelessly on Next.js App Router + Vercel Hobby tier.

---

## 2. Technology Stack

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework & Runtime** | Next.js `^16.5.2` (App Router) & React `^19.3.1` | Server-side URL validation (`searchParams`), route handlers, automatic dynamic chunk splitting (`23` JS files), seamless Vercel deployment. |
| **Language** | TypeScript `^5.9.3` (`strict: true`) | Shared domain contracts across catalog, engine, validation, API, architecture projector, and UI. |
| **Styling** | Tailwind CSS `^4.3.5` v4 | Cynbit-inspired tokens (`#041b1e` obsidian-teal, `#006067` primary teal, `#f7fafa`/`#f1f4f4` light surfaces, `#ffddb3`/`#774e00` gold), `@media print` A4 rules. |
| **3D Graphics** | `three@^0.187.0` (`@types/three`) | Native WebGL architectural topology (`TorusGeometry`, node clusters, `CatmullRomCurve3` pulses, `THREE.Points`) with zero React 19 wrapper conflicts. |
| **Scroll Choreography** | `gsap@^3.15.1` (`ScrollTrigger`) | Scroll-scrubbed vertical SVG spine drawing, opposing horizontal stage entrances, and parallax layers loaded dynamically only on desktop `>= 640px`. |
| **UI Motion** | `motion@^15.0.3` (`LazyMotion` + `domAnimation`) | Interruptible springs and layout transitions isolated behind `MotionFeatureBoundary` inside dynamically code-split workflow islands. |
| **Validation** | `zod@^4.6.7` | Single source of truth for URL query params, API request payloads, field-level errors, and `localStorage` draft hydration. |
| **Testing & A11y** | Vitest `^5.1.2`, Playwright `^1.66.0`, `@axe-core/playwright` | `31` deterministic unit/API tests + `14` real headless browser desktop/mobile journeys with zero critical/serious axe issues. |

---

## 3. Modular Directory Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts                     # Lightweight health & catalog metadata endpoint
│   │   ├── blueprint/recommend/route.ts        # Server-side Zod validation + deterministic engine
│   │   └── blueprint/demo-inquiry/route.ts     # Stateless simulated inquiry receipt, transmittedToCynbit: false
│   ├── evaluation/page.tsx                     # Before/After comparison & 24-scenario evaluation
│   ├── globals.css                             # Design tokens, cosmos/blueprint grids, keyframes, @media print
│   ├── icon.svg                                # Prototype vector badge icon
│   ├── layout.tsx                              # Fonts, skip link, accurate prototype/privacy banner, MotionProvider
│   └── page.tsx                                # SSR URL param parser + full-bleed alternating section layout
├── components/
│   ├── ArchitecturalHero.tsx                   # Full-bleed dark cosmos hero, glass HUD, track tabs, idle 3D loader
│   ├── HeroCanvas3D.tsx                        # Lazy-loaded Three.js WebGL scene + offscreen pause + buffer disposal
│   ├── StorytellingPipeline.tsx                # 4-stage #scroll-story with desktop GSAP ScrollTrigger scrub & SVG spine
│   ├── InteractiveBentoShowcase.tsx            # Dark full-width 6-tile live capability demonstrations
│   ├── ContextEntryStrip.tsx                   # Context carryover simulation strip (?service=, ?product=, fallback)
│   ├── BlueprintWorkspace.tsx                  # Atelier builder frame, mode switcher, scenario bar, ssr:false step splits
│   ├── DiscoveryStep1.tsx / Step2.tsx / Step3.tsx
│   ├── LiveSummaryPanel.tsx                    # Sticky desktop sidebar & mobile disclosure + inspectable technical ID
│   ├── BlueprintResultView.tsx                 # Primary dark match card, result navigation, PII-free downloads & print
│   ├── ArchitectureDiagram.tsx                 # Dark engineering blueprint stage, zoom 85–120%, fullscreen modal, inspector
│   ├── RoadmapTimeline.tsx                     # Dark-header 5-stage customized implementation timeline
│   ├── ImpactEstimator.tsx                     # Conditional INR/USD capacity calculator with animated effort bars
│   ├── PrintableBlueprintReport.tsx            # Clean A4 @media print executive report
│   ├── QuickInquiryForm.tsx                    # Preserved 5-field quick inquiry with carried context
│   ├── ReviewerTour.tsx                        # Opt-in 8-beat 90-second interactive walkthrough
│   ├── MotionProvider.tsx                      # System reduced-motion + in-app Motion On/Off state store
│   ├── MotionFeatureBoundary.tsx               # Isolated LazyMotion + domAnimation strict boundary
│   ├── EvaluationScenarioExplorer.tsx          # Interactive category filters + 7-dim bar animations on /evaluation
│   ├── BeforeAfterComparison.tsx               # Interactive generic vs Blueprint brief comparison widget
│   └── Navbar.tsx                              # Compact responsive header, Motion toggle & continuous scroll progress bar
├── data/
│   ├── catalog.ts                              # Grounded 12 services, 3 SaaS products, 3 demo scenarios
│   └── evaluation-scenarios.ts                 # 24 pre-specified deterministic evaluation scenarios
├── lib/
│   ├── blueprint/                              # architecture.ts, completeness.ts, draftStorage.ts, estimator.ts, formatter.ts, roadmap.ts
│   ├── evaluation/runner.ts                    # Fixed-rubric 24-scenario evaluator
│   ├── motion/                                 # presets.ts (Motion tokens) + gsapConfig.ts (ScrollTrigger registry)
│   ├── recommendation/engine.ts                # Deterministic weighted scoring, tie-breaking, uncertainty gate
│   └── validation/                             # blueprint.ts (Zod schemas & pruner) + http.ts (32 KB payload ceiling)
└── types/
    └── blueprint.ts                            # Strict TypeScript domain interfaces
```

---

## 4. Animation Lifecycle, Performance & Accessibility Architecture

1. **Performance-First Motion Partitioning:**
   - **Desktop Idle Three.js (`HeroCanvas3D.tsx`):** Loaded cleanly via `next/dynamic(..., { ssr: false })` and scheduled after initial paint via `requestIdleCallback` (`timeout: 650 ms`) only when `window.innerWidth >= 640` and motion is active. An `IntersectionObserver` (`threshold: 0.05`) and `document.visibilitychange` pause the RAF loop offscreen, while geometry, lines, materials, and `WebGLRenderer` are explicitly disposed on unmount. Timestamp deltas clamp `Math.max(0, now - startTime)` and wrap normalized spline coordinates `0 <= u < 1` safely across every frame.
   - **Lightweight Mobile SVG Fallback:** Viewports `< 640px`, reduced-motion sessions, and devices without WebGL never download `three.js` (`~680 KB` saved); they render crisp animated orbital SVG paths and beacons with zero runtime error.
   - **Viewport-Gated Lazy GSAP (`StorytellingPipeline`, `InteractiveBentoShowcase`, `ContextEntryStrip`):** Each section uses an `IntersectionObserver` (`rootMargin: "260px"`) to dynamically `import("@/lib/motion/gsapConfig")` strictly on `>= 640px` screens, keeping initial `/` JavaScript parsing and mobile TBT low (`400 ms` TBT vs `1,590 ms` pre-optimization) while keeping desktop scroll animations intact.
   - **Contrast-Safe Scroll Reveals:** Directional GSAP transitions animate `x`, `y`, `scale`, and `strokeDashoffset` without lowering card opacity below `1` before viewport entry, guaranteeing WCAG contrast (`100` Lighthouse Accessibility) at `scrollY = 0` and mid-scroll.
   - **Dual Motion Controls:** Honors OS `prefers-reduced-motion: reduce` and the navbar **`Motion: On / Off`** toggle (`html[data-motion="reduced"]` persisted under non-sensitive `cynbit_blueprint_motion_pref` + `"always"` in `MotionConfig`).

---

## 5. Grounded Domain, API Contracts & Privacy Controls

1. **`GET /api/health`:** Reports `{ status: "ok", prototype: true, officialService: false, catalog: { services: 12, products: 3 } }`.
2. **`POST /api/blueprint/recommend`:** Enforces a strict `32,768` byte ceiling via `readBoundedJsonBody()`, validates with `discoveryInputSchema`, runs deterministic scoring + conditional architecture + 5-stage roadmap generation (`generateBlueprint()`), and returns structured `{ blueprint }` or explicit `insufficient-information` guidance.
3. **`POST /api/blueprint/demo-inquiry`:** Validates Guided or Quick Inquiry payloads via `demoInquirySchema` (`.superRefine()` checks Quick Inquiry `message.trim().length >= 10`), returning an in-memory receipt (`demoMode: true`, `transmittedToCynbit: false`, `storedInDatabase: false`).
4. **Privacy Distinction:** Server routes validate statelessly in memory per request with **no database or inquiry log persistence**; `formatBlueprintMarkdown()` / JSON downloads omit contact PII by default and neutralize Markdown control sequences; optional browser `localStorage` draft saving (`draftStorage.ts`, 24h TTL) uses a Zod-validated structural whitelist that **excludes** free-text notes (`projectNotes`, `currentTech`, `optionalBudgetNote`, `industryOther`) and contact details.
5. **Security Headers (`next.config.ts`):** Sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`.
