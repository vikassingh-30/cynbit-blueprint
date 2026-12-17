# Cynbit Blueprint — Intelligent Project Discovery & Requirement Builder (`v1.1.0`)

> **Independent Assessment Prototype Notice:** This application is an independent Full Stack Developer Intern technical assessment prototype inspired by [cynbit.in](https://cynbit.in/). It is **not** an official Cynbit Technologies service. API handlers perform **temporary, stateless request validation in memory** with **no server-side database**, simulated inquiries never transmit to Cynbit, and optional browser local drafts store **non-sensitive structured choices only**.

**Cynbit Blueprint** reimagines the **"The Blueprint."** section of Cynbit Technologies' contact flow as an immersive, scroll-choreographed 4-step project discovery experience combining a **Three.js 3D architectural hero**, **GSAP `ScrollTrigger` storytelling**, an **explainable deterministic recommendation engine**, a **dynamic engineering architecture canvas**, **interactive capability demos**, and **PII-free project brief exports**, while preserving the 5-field **Quick Inquiry** path.

---

## Live Prototype & Assessment Deliverables

| Resource | Link / Path | Status |
| :--- | :--- | :--- |
| **Live Deployed Prototype (v1.1.0)** | [`https://cynbit-blueprint-one.vercel.app`](https://cynbit-blueprint-one.vercel.app) | Public Vercel Hobby production URL (`HTTP 200`, zero auth) |
| **Live Evaluation Dashboard** | [`https://cynbit-blueprint-one.vercel.app/evaluation`](https://cynbit-blueprint-one.vercel.app/evaluation) | Interactive Before/After + 24-scenario deterministic benchmark |
| **Public GitHub Repository** | [`https://github.com/vikassingh-30/cynbit-blueprint`](https://github.com/vikassingh-30/cynbit-blueprint) | Public repo (`main`, `enhancement/cinematic-experience`, `v1.0.0`, `v1.1.0`) |
| **Technical Report PDF (Preview)** | [`docs/TECHNICAL_REPORT.pdf`](./docs/TECHNICAL_REPORT.pdf) | Multi-page formatted engineering report with embedded screenshots |
| **Technical Report PDF (Direct Download)** | [`TECHNICAL_REPORT.pdf (raw download)`](https://github.com/vikassingh-30/cynbit-blueprint/raw/main/docs/TECHNICAL_REPORT.pdf) | Direct PDF download from GitHub `main` |
| **67.8s Browser Walkthrough Video** | [`docs/evidence/phase4-2/cynbit-blueprint-phase4-2-demo.webm`](./docs/evidence/phase4-2/cynbit-blueprint-phase4-2-demo.webm) · [`Direct video download`](https://github.com/vikassingh-30/cynbit-blueprint/raw/main/docs/evidence/phase4-2/cynbit-blueprint-phase4-2-demo.webm) | Full desktop + mobile walkthrough covering 3D hero, scroll story, wizard, canvas & Bento |
| **3–5 Min Demonstration Script** | [`docs/DEMO_GUIDE.md`](./docs/DEMO_GUIDE.md) | Structured live walkthrough beats & spoken video narration script |
| **Interview & Architecture Defense** | [`docs/INTERVIEW_GUIDE.md`](./docs/INTERVIEW_GUIDE.md) | Plain-language deep dive + 27 source-grounded engineering Q&As |

---

## Visual Overview (`v1.1.0`)

### Interactive 3D WebGL Hero & Floating Topology HUD (`1440×900`)
![Cynbit Blueprint 3D WebGL Hero and HUD](./docs/evidence/phase4-2/phase4-2-desktop-hero.png)

### Scroll-Driven Transformation Sequence & Atelier Discovery Workspace
| Scroll Storytelling (`#scroll-story`) | Discovery Wizard & Live Summary (`#blueprint-builder`) |
| :---: | :---: |
| ![Scroll Storytelling Sequence](./docs/evidence/phase4-2/phase4-2-desktop-story.png) | ![Atelier Discovery Wizard and Live Summary](./docs/evidence/phase4-2/phase4-2-desktop-wizard.png) |

### Dark Engineering Canvas, Interactive Bento Showcase & Responsive Mobile Experience
| Dark Engineering Architecture Canvas | 6-Tile Interactive Capabilities Matrix (`#showcase`) |
| :---: | :---: |
| ![Dark Architecture Canvas and Inspector](./docs/evidence/phase4-2/phase4-2-desktop-architecture.png) | ![Interactive Bento Capabilities Showcase](./docs/evidence/phase4-2/phase4-2-desktop-bento.png) |

| Automation Estimator (`INR` Default) & Roadmap | Mobile Hero (`375×812`) | Mobile Architecture (`375×812`) |
| :---: | :---: | :---: |
| ![Automation Impact Estimator](./docs/evidence/phase4-2/phase4-2-desktop-estimator.png) | ![Mobile 3D Alternative Hero](./docs/evidence/phase4-2/phase4-2-mobile-hero.png) | ![Mobile Architecture Flow](./docs/evidence/phase4-2/phase4-2-mobile-architecture.png) |

---

## Existing Website Problem & Context-Loss Findings

A strictly read-only inspection of `https://cynbit.in/`, `/services`, `/products`, and `/contact` (detailed in [`docs/WEBSITE_AUDIT.md`](./docs/WEBSITE_AUDIT.md)) identified two concrete bottlenecks:

1. **Unstructured `/contact` ("The Blueprint.") Form:** Collects five generic inputs (`fullName`, `email`, optional `company`, optional plain-text `industry`, and an open `message` textarea) with zero structured guidance across Cynbit's **12 technical services** or **3 proprietary SaaS platforms** (`Cynbit Studio`, `TenantEase`, `Revio`).
2. **Service & Product Context Loss Across Pages:**
   - **On `/products`:** Clicking *Schedule Tour* (`TenantEase`) or *Audit Reputation Architecture* (`Revio`) scrolls to `#inquiry`, where the product selector remains defaulted to `Studio` rather than pre-selecting the clicked platform.
   - **Across `/`, `/products`, and `/contact`:** CTAs such as *Start discovery*, *Start discovery phase*, and *Speak to an architect* link to plain `/contact` without query parameters or carried service/product intent.
   - **On `/services`:** Track buttons open inline drawers rather than deep-linking sub-services into the discovery workflow.

---

## Key Capabilities & Interactive Architecture (`v1.1.0`)

- **3D WebGL Architectural Hero (`HeroCanvas3D.tsx` + `ArchitecturalHero.tsx`):** Full-bleed dark-teal (`#041b1e` → `#06282c`) Three.js WebGL scene rendering rotating isometric node hulls, orbital teal/gold halos, `CatmullRomCurve3` pipes with travelling luminous pulses, ambient particles (`THREE.Points`), pointer camera parallax, and domain track presets (`Document AI`, `Property Ops`, `Reputation AI`). Automatically suspends rendering offscreen via `IntersectionObserver` / `visibilitychange`, disposes all WebGL buffers/materials cleanly, falls back cleanly on unsupported WebGL devices, and swaps on viewports `< 640px` or `prefers-reduced-motion` to a lightweight animated SVG orbital backdrop.
- **GSAP `ScrollTrigger` Storytelling (`StorytellingPipeline.tsx`):** Scrubbed vertical SVG spine drawing alongside opposing left/right directional stage reveals (*Unstructured Inquiry* → *Structured Discovery* → *Deterministic Engine* → *Conceptual Architecture*), maintaining readable opacity (`opacity: 1`) across scroll positions. Lazy-loaded dynamically via `IntersectionObserver` strictly on `>= 640px` viewports to protect mobile TBT.
- **Motion System & In-App Toggle (`MotionProvider.tsx`, `MotionFeatureBoundary.tsx`, `Navbar.tsx`):** Combines `LazyMotion` (`domAnimation` strict islands on dynamically loaded workflow views) with system `prefers-reduced-motion` support and a sticky header **`Motion: On` / `Motion: Off`** toggle plus passive scroll progress bar.
- **6-Tile Interactive Capabilities Matrix (`InteractiveBentoShowcase.tsx`):** Mini live experiences demonstrating `?product=` / `?service=` context packet flow, adaptive question pruning, replayable factor score bars, clickable dark architecture nodes, interactive `INR` capacity slider comparison (`30%`/`45%`/`60%`), and PII-free report assembly previews.
- **Context-Aware 4-Step Wizard + Preserved Quick Inquiry (`BlueprintWorkspace.tsx`):**
  - Validates `?service=`, `?product=`, `?track=`, and `?mode=quick` via Zod (`parseBlueprintSearchParams`), surfacing graceful inline notices on malformed query parameters.
  - Supports **Guided Discovery** (12 plain-language objective cards, adaptive Step 2 pruning, constraints, and *Not sure yet* fallbacks), **3 one-click demo scenarios**, an **opt-in 8-beat 90-second Reviewer Tour** driving the real API, **Sticky Live Blueprint Summary Panel**, **Stale-Result Protection**, **Opt-In Non-Sensitive Draft Recovery** (`localStorage` 24h TTL excluding contact info & free-text notes), and the preserved **5-field Quick Inquiry** tab.
- **Dark Engineering Architecture Canvas & Exports (`ArchitectureDiagram.tsx`, `RoadmapTimeline.tsx`, `ImpactEstimator.tsx`, `PrintableBlueprintReport.tsx`):** Interactive node highlighting (`Linked`), zoom (`85%`–`120%` + reset), `Escape`-closable fullscreen modal, custom 5-stage planning roadmap, optional non-FX `INR`/`USD` capacity calculator, Markdown-sanitized `.md`/`.json` downloads, and dedicated `@media print` A4 report layout.

---

## Before-and-After Comparison

| Dimension | Existing `cynbit.in/contact` ("The Blueprint.") | Cynbit Blueprint (`v1.1.0`) |
| :--- | :--- | :--- |
| **Visual Hero & Journey** | Static hero copy + generic contact box | Full-bleed Three.js 3D architectural cosmos + GSAP scroll transformation sequence + 6 live interactive Bento demos |
| **Field Structure** | 5 generic fields (`fullName`, `email`, `company`, plain-text `industry`, `message`) | Optional 4-step adaptive intake **plus** preserved 5-field Quick Inquiry tab |
| **Product/Service Context** | Lost when routing from `/products` (`Studio` default) or `/services` | Validated `?service=`, `?product=`, `?track=`, `?mode=` carried across discovery steps & Quick Inquiry |
| **Uncertainty Handling** | Unstructured textarea only | Explicit *"Not sure yet"* options + deterministic `insufficient-information` guard with clarifying prompts |
| **Pre-Call Deliverables** | None visible before follow-up | Conceptual architecture canvas + node inspector, 5-stage planning sequence, INR estimator, PII-free `.md`/`.json`/PDF brief |
| **Structured Rubric Coverage** | `1/7` structured dimensions (`14%` — optional industry only; prose in `message` can still capture nuance) | `78%` average structured coverage across 24 synthetic scenarios (`100%` matched-factor transparency) |

---

## Technical Architecture

```mermaid
flowchart LR
    URL["URL Params (?service, ?product, ?track, ?mode)"] --> SSR["Next.js App Router SSR (src/app/page.tsx)"]
    SSR --> Parse["Zod URL Parser (parseBlueprintSearchParams)"]
    Hero3D["ArchitecturalHero + Lazy Three.js Canvas / Mobile SVG"] --> Story["StorytellingPipeline (Lazy Desktop GSAP ScrollTrigger)"]
    Parse --> UI["BlueprintWorkspace (Atelier Steps 1-3 + Sticky Summary)"]
    UI -->|"Steps 2-4 + Tour (ssr: false dynamic islands)"| Motion["MotionFeatureBoundary (LazyMotion + domAnimation)"]
    UI -->|"Opt-In Non-PII Selections"| LS["Browser localStorage (24h TTL, Strict Whitelist)"]
    UI -->|"POST /api/blueprint/recommend"| RecAPI["Recommend Route Handler (<= 32 KB, Zod)"]
    RecAPI --> Engine["Deterministic Scoring Engine (engine.ts)"]
    Engine --> Catalog["Grounded Catalog: 12 Services + 3 SaaS Products"]
    Engine --> Arch["Architecture Projector + Roadmap Builder"]
    Arch --> Step4["Step 4 Dark Blueprint Canvas, Node Inspector, Estimator & Print/Export"]
    UI -->|"POST /api/blueprint/demo-inquiry"| DemoAPI["Stateless Demo Inquiry Route (transmittedToCynbit: false)"]
```

### Technology Stack & Rationale

| Technology | Version / License | Rationale |
| :--- | :--- | :--- |
| **Next.js App Router & React** | `^16.5.2` / `^19.3.1` (`MIT`) | SSR URL validation, route handlers, automatic dynamic code-splitting (`23` JS chunks), and Vercel Hobby compatibility. |
| **TypeScript (`strict`)** | `^5.9.3` (`Apache-2.0`) | Compile-time integrity across the 12 services, 3 products, adaptive field pruning, and API payloads. |
| **Tailwind CSS v4** | `^4.3.5` (`MIT`) | Cynbit-inspired tokens (`#041b1e` obsidian-teal, `#006067` primary teal, `#f7fafa`/`#f1f4f4` off-white, `#ffddb3`/`#774e00` gold) + native `@media print`. |
| **Three.js** | `^0.187.0` (`MIT`) | Native WebGL 3D hero scene without React 19 wrapper conflicts; lazy-loaded only on `>= 640px` idle mount with offscreen pause & disposal. |
| **GSAP (`ScrollTrigger`)** | `^3.15.1` (Standard GreenSock) | Scrubbed SVG spine draw and parallax reveals lazy-loaded via `IntersectionObserver` on desktop only. |
| **Motion for React** | `^15.0.3` (`MIT`) | `LazyMotion` strict islands (`domAnimation`) wrapping dynamically loaded Step 2, Result, Tour, and Evaluation views. |
| **Zod + Vitest + Playwright + axe** | Verified `0` audit vulns | Unified runtime validation + `31` unit/API checks + `14` desktop/mobile E2E journeys + WCAG accessibility verification. |

---

## Recommendation Engine & API Documentation

Implemented in [`src/lib/recommendation/engine.ts`](./src/lib/recommendation/engine.ts) without paid external AI APIs:
1. **Signal Sufficiency Gate:** If zero concrete objectives exist, `primaryPainArea` is empty or `"not-sure"`, and total meaningful signals `< 2`, returns `status: "insufficient-information"` and defers detailed architecture (`architecture.isReady = false`).
2. **Additive Rules:** Scores Step 1 goals (`+46` to `+48`), exploratory pain (`+28` to `+34`), domain/maturity (`+10` to `+18`), adaptive Step 2 signals (`+8` to `+22`), scale/priority modifiers (`+6` to `+8`), and advisory entry context (`+10` service/product, `+6` track — tips ties without overriding conflicting goals).
3. **Deterministic Ranking:** Sorts by `(1) rawScore -> (2) matchedFactors.length -> (3) matchesContext -> (4) catalogIndex`, normalizing display scores (`<= 100`) and admitting up to 3 complementary matches (`>= 24` and `>= floor(primary.score * 0.45)`).

### API Endpoints (`32,768` byte request cap in [`src/lib/validation/http.ts`](./src/lib/validation/http.ts))

| Endpoint | Method | Behavior | Status Codes |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Prototype metadata and grounded catalog counts (`12` services, `3` products) | `200` |
| `/api/blueprint/recommend` | `POST` | Validates `DiscoveryInput` via `discoveryInputSchema` and returns structured blueprint, architecture, and roadmap | `200`, `400`, `413`, `500` |
| `/api/blueprint/demo-inquiry` | `POST` | Validates Guided/Quick demo submissions statelessly (`transmittedToCynbit: false`, `storedInDatabase: false`) | `200`, `400`, `413` |

---

## Local Setup & Verification Suite

```bash
npm install
npm run build
npm run start        # Serves production build at http://localhost:3000
```

```bash
npm run lint         # ESLint checks
npm run typecheck    # Strict TypeScript (tsc --noEmit)
npm run test         # Vitest: 5 files, 31 unit & API tests
npm run test:e2e     # Playwright: 14 desktop + mobile Chromium + axe + WebGL tests
```

---

## Evaluation, Lighthouse Benchmarks & Performance Trade-Offs

### 24-Scenario Deterministic Benchmark (`/evaluation`)

| Metric | Verified Result | Notes |
| :--- | :--- | :--- |
| **Ready-Scenario Top-1 / Top-3 Alignment** | **22 / 22 (100%)** | Locked expected IDs in `src/data/evaluation-scenarios.ts` prior to run (synthetic consistency check, not field lead accuracy) |
| **Status Classification (`ready` vs `insufficient-information`)** | **24 / 24 (100%)** | Correctly triggers clarifying questions and suppresses architecture diagrams on sparse inputs |
| **Explanation Coverage** | **100%** | Every match lists explicit weighted `matchedFactors` |
| **Structured Rubric Coverage (7 Dimensions)** | **78% avg vs. 14% (`/contact`)** | Measures structured schema capture (`1/7` optional industry on `/contact`; free-text `message` can still carry user prose) |

### Lighthouse Lab Comparison (`v1.0.0` Static Baseline vs. `v1.1.0` Interactive 3D & Scroll Release)

Measured against local `npx next start -p 3000` with **Lighthouse `13.8.0`** (simulated throttling):

| Release / Audited Target | Perf | A11y | BP | SEO | FCP / LCP / TBT / CLS | Initial JS Loaded (`Script` bytes) |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **`v1.0.0` Baseline — `/` Desktop** (`BenchmarkIdx 2365`) | **100** | **100** | **100** | **100** | `0.3s` / `0.3s` / `0ms` / `0` | `723,154` (`296 KiB` total) |
| **`v1.0.0` Baseline — `/` Mobile** (`BenchmarkIdx 2365`) | **97** | **100** | **100** | **100** | `0.9s` / `0.9s` / `200ms` / `0` | `723,154` (`296 KiB` total) |
| **`v1.1.0` Final — `/` Desktop** (`BenchmarkIdx 506.5`) | **90** | **100** | **100** | **100** | `0.4s` / `0.4s` / `240ms` / `0` | `1,370,061` (`485 KiB` transfer w/ Three.js WebGL) |
| **`v1.1.0` Final — `/` Mobile** (`BenchmarkIdx 471.5`) | **90** | **100** | **100** | **100** | `1.2s` / `1.2s` / `400ms` / `0` | `702,064` (`306 KiB` transfer; WebGL & GSAP skipped) |
| **`v1.1.0` Final — `/evaluation` Desktop** (`BenchmarkIdx 406`) | **100** | **100** | **100** | **100** | `0.3s` / `0.3s` / `40ms` / `0` | `583,710` (`257 KiB` transfer) |

*Performance Trade-Off Analysis:* Introducing `three@0.187.0` and `gsap@3.15.1` on `/` originally lifted initial mobile TBT to `1,590 ms` (`Perf: 70`). Gating Three.js and GSAP `ScrollTrigger` exclusively to `>= 640px` desktop idle/intersection triggers (`HeroCanvas3D` SVG fallback on mobile), removing mobile `backdrop-filter` passes, and code-splitting below-the-fold sections cut mobile TBT by **75%** (`1,590 ms` → **`400 ms`**) and mobile JS transfer by **48.8%** (`1,368 KB` → **`702 KB`**, less initial JS than `v1.0.0`) while delivering **`90 / 100 / 100 / 100`** on both desktop and mobile even under lower laptop `BenchmarkIdx` (~`470–506`).

---

## Privacy, Security & Limitations

- **Zero Server Persistence or Transmission:** Stateless API validation validates requests temporarily in memory only; `POST /api/blueprint/demo-inquiry` enforces `transmittedToCynbit: false` and `storedInDatabase: false`.
- **Safe Bounded APIs & Escaped Exports:** Both `POST` endpoints reject `> 32 KB` payloads (`413`) and malformed JSON (`400`), apply HTTP security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`), sanitize Markdown syntax characters inside downloads, and enforce `Found 0 vulnerabilities` across `npm audit --omit=dev`.
- **Known Limitations:** Free-text `projectNotes` do not weight deterministic scoring; broad goals (`scale-cloud`, `search-conversion`) favor infrastructure unless context or sub-options narrow them (Scenarios 9 & 14); Automation Impact Estimator outputs reflect gross user-assumed hours rather than realized savings or ROI; WebGL degrades cleanly to orbital SVG rings on headless/unsupported GPU devices; automated `axe` checks are complemented by keyboard testing, while full screen-reader (NVDA/VoiceOver) audits remain future pre-production QA.

---

**Independent Assessment Prototype Disclaimer:** Built solely for Cynbit Technologies' technical assessment. Source and live demo URLs carry no implied partnership, official SLA, or pricing endorsement.
