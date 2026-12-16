# Cynbit Blueprint — Live Demonstration & Recording Guide

> **Purpose:** Structured 3–5 minute live walkthrough and narration script for demonstrating **Cynbit Blueprint** (Full Stack Developer Intern technical assessment prototype for Cynbit Technologies).
> **Notice:** Identify the application clearly as an independent assessment prototype inspired by [cynbit.in](https://cynbit.in/) — not an official Cynbit service.

---

## Pre-Demo Checklist

- Open a clean browser session (`1440×900` desktop recommended; keep a `375×812` mobile viewport ready in DevTools if showing responsiveness).
- Open two tabs or keep the live prototype URL on **Tab 1** (`/` at `#blueprint-builder` reachable immediately) and `/evaluation` linked for beat 10.
- Use fictional test contact details only if submitting the simulated Demo Inquiry (`Alex Rivera (Demo)`, `alex.demo@example.com`).

---

## Structured 3–5 Minute Walkthrough (11 Beats)

### Beat 1 — Original Website Problem (~0:00–0:25)
- **What to show:** Briefly reference `cynbit.in`'s `/`, `/services`, `/products`, and `/contact` audit findings on `/evaluation` or via the Before/After cards, then focus on the prototype homepage hero (`Turn vague inquiries into structured solution blueprints.`).
- **Key point:** On `cynbit.in/contact`, `"The Blueprint."` asks for 5 generic fields (`Full Name`, `Email`, optional `Company`, plain-text `Industry`, and `Your Message`). Prospective clients with operational pain—like PDF invoice entry or multi-branch reviews—must guess which of Cynbit's 12 services or 3 SaaS products fit. Meanwhile, clicking *Schedule Tour* on `TenantEase` or *Audit Reputation Architecture* on `Revio` (`cynbit.in/products`) scrolls to `#inquiry` where `Studio` remains selected by default, and `Speak to an architect` routes to plain `/contact` with zero context.

### Beat 2 — Context-Aware Service & Product Discovery (~0:25–0:55)
- **What to show:** Scroll slightly to **Context-Aware Entry Simulation** (`#context-entry`) or click **TenantEase (`?product=tenantease`)** and **Revio (`?product=revio`)**, then click **Invalid URL Fallback (`?service=unknown-demo`)**.
- **Key point:** Show the originating context pill inside `"Choose your inquiry style"`, switch between **Guided Discovery** and **Quick Inquiry** tabs to show the context stays preserved (`Carried context: TenantEase (product)`), then click **Clear** or select **General discovery** to show context is treated as an advisory preference—never forced.

### Beat 3 — Adaptive Requirement Collection (~0:55–1:35)
- **What to show:** Inside **Guided Discovery**, select:
  - Step 1 Objective: **Eliminate manual document & data entry work**
  - Industry: **Fintech / Financial Operations**
  - Maturity: **Manual workflows & spreadsheets**
  - Notice the **Live Blueprint Summary** sidebar updating in real time (`Requirement Completeness`, answered vs. explicitly unknown vs. unanswered items).
  - Click **Continue to Adaptive Questions**.
- **Key point:** Step 2 displays only document/AI follow-ups (*Primary workflow bottleneck* and *Current tools*), completely hiding unrelated property-management, reputation, or career-platform branches. Also point out that changing an objective automatically prunes stale Step-2 answers and that every question includes a **"Not sure"** option. Select **Manual PDFs, invoices, forms, or document re-entry** and **Spreadsheets, shared drives & email**, then continue through Step 3 and click **Generate Personalized Blueprint**.

### Beat 4 — Personalized Recommendations (~1:35–2:00)
- **What to show:** Step 4 Primary Recommendation card (**LLM Automation**) and matched factors.
- **Key point:** Emphasize that recommendations come from a **deterministic, rule-based TypeScript scoring engine** behind `POST /api/blueprint/recommend` (zero paid/external LLM API calls). Each rule-relevance score lists exact `Matched factors`, suggested scope, and open questions rather than black-box claims.

### Beat 5 — Dynamic Conceptual Architecture Diagram (~2:00–2:20)
- **What to show:** The responsive conceptual architecture flow (`Document Ingestion to Structured Business Workflow`).
- **Key point:** Highlight that this diagram is **conditionally projected** from validated inputs—note the conditional **Human Review & Exception Queue** stage (`04 Governance`) included automatically because starting maturity is `manual-spreadsheets`. If inputs are too vague (`Not sure` across signals), the engine intentionally withholds a detailed diagram rather than inventing misleading architecture.

### Beat 6 — Interactive Node Inspector (~2:20–2:40)
- **What to show:** Click **04 Governance — Human Review & Exception Queue** inside the architecture diagram.
- **Key point:** Show the inspector updating below with **Purpose**, **Role in System**, **Linked User Requirement**, **Dependencies**, **Assumptions to Confirm**, and **Why Included**.

### Beat 7 — Personalized Implementation Roadmap (~2:40–3:00)
- **What to show:** The **Personalized Planning Roadmap** (`5 Planning Stages`).
- **Key point:** Show how Stage 3–5 tasks adapt (SaaS configuration vs. custom implementation vs. legacy cutover) while clearly marking the sequence as suggested planning stages—never fabricated delivery timelines or SLA guarantees.

### Beat 8 — Automation Impact Estimator (~3:00–3:25)
- **What to show:** Scroll to **Automation Impact Estimator (User Assumptions)** (default currency **INR (₹)**, 5 operators × 1.5 hrs/day × 22 days at ₹500 INR/hr, 45% assumed reduction -> `165 hrs/mo` baseline, `74.3 hrs/mo` / `891.6 hrs/yr` recovered, `₹37,150 INR/mo` gross capacity). Change **Operators / Staff** to `10` (`330 hrs/mo`, `₹74,250 INR/mo`) or toggle the currency unit to `USD ($)`.
- **Key point:** Clearly emphasize that the estimator only appears for automation-relevant blueprints, labels units transparently (`INR` / `USD` with no silent FX conversion), and never pretends gross hours recovered automatically equal cash savings or ROI.

### Beat 9 — Printable Project Report & PII-Free Exports (~3:25–3:50)
- **What to show:** Scroll up to the export toolbar (`Print / Save PDF`, `Download .md`, `Download .json`, `Copy Brief`), optionally trigger `.md` download or click **Edit Objectives** to demonstrate **stale-result invalidation** (exports and printing lock automatically until regenerated), and open the browser print preview (`Print / Save PDF`) showing the `@media print` brief layout.
- **Key point:** Personal contact details are excluded from exports and print views by default, and Markdown exports escape special syntax inside user-entered text.

### Beat 10 — Evaluation & Before/After Evidence (~3:50–4:20)
- **What to show:** Navigate to `/evaluation` via the top bar. Toggle between **Property Manager**, **Multi-Location Brand**, and **Fintech Operations** in the Before/After widget, then scroll to the **24-Scenario Fixed Benchmark** table.
- **Key point:** Report verified numbers honestly: `22/22` (`100%`) Top-1 and Top-3 alignment on ready synthetic scenarios, `24/24` status checks (including the 2 insufficient-information scenarios), and `78%` average structured completeness across the 7 core scoping dimensions (vs. `14%` structured capture on the generic `/contact` form, noting its free-text `message` can still capture unstructured details). Mention the documented failure analysis on broad objectives (Scenarios 9 and 14) and emphasize these are synthetic benchmark checks, not live conversion claims.

### Beat 11 — Architecture, Privacy & Limitations Summary (~4:20–4:45)
- **What to show:** Optionally trigger **Simulate Quick Inquiry (Demo)** or **Preview Simulated Demo Submission** (`transmittedToCynbit: false`, `storedInDatabase: false`).
- **Key point:** Summarize the stateless Next.js App Router + Zod + deterministic TypeScript backend (`32 KB` payload bound on API routes, opt-in local draft recovery excluding free-text notes & contacts, Playwright + Vitest + axe + Lighthouse verification) and reiterate that this is an independent prototype ready for progressive integration into `cynbit.in`.

---

## Recording Spoken Script (~3.5 Minutes)

> **[0:00 — Opening & Problem]**
> "Hi, I'm Vikas, and this is **Cynbit Blueprint** — an independent Full Stack Developer assessment prototype built to reimagine the *The Blueprint* contact experience on `cynbit.in`. During my read-only audit of Cynbit's website, I noticed two key friction points. First, the `/contact` form asks buyers for their name, email, optional company, plain-text industry, and a generic message—giving non-technical visitors no structured guidance across Cynbit's 12 services and 3 SaaS products (`Cynbit Studio`, `TenantEase`, and `Revio`). Second, clicking *Schedule Tour* on TenantEase or *Audit Reputation Architecture* on Revio drops the product selection back to `Studio` or plain `/contact`, forcing customers to re-explain what they already clicked."

> **[0:40 — Context Entry & Adaptive Discovery]**
> "Cynbit Blueprint solves both without slowing down decisive buyers. Notice right at the top we support URL context parameters like `?product=tenantease` or `?product=revio`, while handling unknown parameters safely. I can stay in **Guided Discovery** or switch into the familiar 5-field **Quick Inquiry** tab with my context carried over. Let's walk through Guided Discovery for an operations team drowning in manual PDFs. As I choose *Eliminate manual document & data entry work*, *Fintech*, and *Manual workflows & spreadsheets*, notice the **Live Blueprint Summary** on the right updates completeness transparently—separating answered items, explicitly unknown items, and unanswered fields. On Step 2, only relevant document and AI follow-ups appear; unrelated property or reputation fields stay hidden."

> **[1:35 — Recommendations, Architecture & Inspector]**
> "Submitting Step 3 calls `POST /api/blueprint/recommend`, validated server-side with Zod. Our deterministic rule engine—with zero external LLM calls—identifies **LLM Automation** as the primary fit, accompanied by exact matched factors so every score is explainable. Below that is a **dynamic conceptual architecture diagram** generated conditionally from the user's answers. Because the starting maturity is manual spreadsheets, it automatically injects an `04 Governance — Human Review & Exception Queue` node. Clicking any node opens an inspector detailing its purpose, linked user requirement, dependencies, and assumptions to confirm."

> **[2:20 — Roadmap, INR Capacity Estimator & Printable Brief]**
> "Next, the workspace tailors a **5-stage implementation roadmap** without fabricating delivery dates or commercial quotes. For automation scenarios, an optional **Impact Estimator**—defaulting cleanly to INR alongside USD unit selection without silent FX conversion—lets operators model hours recovered strictly from their own assumptions. Every result can be downloaded as PII-free Markdown or JSON, or printed directly to PDF using a dedicated `@media print` stylesheet. And if I go back and edit any earlier input, stale-result protection immediately locks exports until regenerated."

> **[3:05 — Evaluation, Privacy & Closing]**
> "Finally, on `/evaluation`, reviewers can inspect side-by-side Before/After comparisons and our **24-scenario deterministic benchmark**: `22/22` Top-1 and Top-3 agreement on ready synthetic cases, `24/24` status handling including insufficient-information guards, and full documentation of known rule-engine limitations—paired with Vitest, Playwright desktop/mobile E2E checks, axe accessibility, and clean Lighthouse lab scores. Every demo submission returns `transmittedToCynbit: false` and stores nothing on the server. Thank you!"
