# Cynbit Website Audit (`cynbit.in`)

**Audit Date:** December 16, 2026  
**Scope:** Publicly accessible pages (`https://cynbit.in/`, `https://cynbit.in/services`, `https://cynbit.in/products`, `https://cynbit.in/contact`) and 7 user-provided reference screenshots.  
**Method:** Strictly read-only DOM, CSS, navigation, and viewport inspection. No forms were submitted, no inquiries were sent, and no intrusive testing was performed.

---

## 1. Verified Observations

### 1.1 Navigation & Customer Inquiry Journey
- **Top Navbar (Desktop):** Displays the Cynbit logo (`/`), dropdown groups (`Company`, `Expertise`, `BitElevate`), direct links (`Blog`, `Contact`), and a dark teal `Join Us` pill button (`hidden md:block`).
  - Clicking `Join Us` does **not** route to careers or contact; it opens **"The Architect's Digest."** newsletter subscription modal (`Business Email` input + `Subscribe Now`).
  - Below `1280px` (`xl`), desktop links collapse into a hamburger menu (`xl:hidden`) with a `Get Started Now` button; on mobile (`375×812`), a floating bottom tab bar (`Home`, `Services`, `Products`, `BitElevate`, `Contact`) appears.
- **Footer:** Lists contact emails (`opportunities@cynbit.in`, `support@cynbit.in`), phone numbers (`+91 89479 62667`, `+91 78912 09777`, `+91 83023 37367`), Jaipur HQ address (`32/115 Pratap Nagar, Jaipur, Rajasthan, 302033`), navigation links, and a newsletter modal trigger.
- **Customer Pathways to Inquiry:**
  - **Homepage (`/`):** Hero (`"Architecting the future with AI automation."`) routes `Start discovery` to `/contact` and `View work` to `/case-studies`. Below-fold sections preview `Custom IT infrastructure`, `Proprietary SaaS suite`, `BitElevate`, `Domain Mastery`, and a 6-step delivery lifecycle (`01 Strategic Audit` through `06 Deployment & evolution`), ending with a `Start discovery phase` CTA (`/contact`).
  - **Services (`/services`):** Section CTAs stay on `/services` and open category-specific slide-over drawers rather than navigating to `/contact`.
  - **Products (`/products`):** Product CTAs scroll to the page's `#inquiry` demo form; only `Speak to an architect` in the bottom banner routes to `/contact`.

### 1.2 Service & Product Discovery
- **Services Catalog (`https://cynbit.in/services`):** Organized into three primary tracks with four sub-services each (12 total), plus a 5-card `Architectural tech stack` capabilities section:
  1. **AI automation suite** (*"Autonomous AI agents & cognitive automation"*):
     - `Autonomous agents` — Smart AI assistants that manage leads and coordination.
     - `LLM automation` — Automate manual data entry and document handling with AI.
     - `AI Voice Agents` — Advanced voice-driven AI for seamless human-machine communication.
     - `AI stack integration` — Embedding elite intelligence into your existing SaaS stack.
  2. **Custom IT services** (*"Scalable software development & cloud solutions"*):
     - `Full-stack dev` — Scalable Web & Mobile platforms built with modern rigor.
     - `Backend systems` — Secure design optimized for 99.9% uptime and zero friction.
     - `Cloud infrastructure` — Deployment across AWS and Azure with zero-trust security.
     - `Legacy migration` — Modernizing monoliths into agile, distributed systems.
  3. **Digital marketing** (*"Data-driven marketing & technical SEO engineering"*):
     - `Performance ads` — Strategic Google & Meta Ads focused on ROI and lead gen.
     - `Technical SEO` — Infrastructure optimization to ensure your platform dominates.
     - `CRM automation` — Engines that nurture leads into loyal advocates automatically.
     - `Funnel optimization` — High-conversion landing pages driven by user behavior.
- **Proprietary SaaS Products (`https://cynbit.in/products`):**
  1. **Cynbit Studio** (*AI-Powered Career Growth Lab*): Placement assessment, AI coding missions, AI code evaluation, AI mentor support, AI mock interviews, AI resume engine, job matcher analysis, and Skill Radar.
  2. **TenantEase** (*Smart Property & Tenant Management Platform*): Rent & payment intelligence (`Auto Reminders`, `Payment Audit`), unit tracking, tenant profiles, and business dashboard.
  3. **Revio** (*AI Reputation & Sentiment Hub*): AI-driven review sync (`Cross-Platform Sync`, `AI Response Engine`, `Sentiment Intelligence`, `Crisis Detection`), multi-location control, and role-based access hierarchy (`Admin`, `Manager`, `Advisor`).

### 1.3 Contact Page (`https://cynbit.in/contact`) & Form Fields
- **Page Structure:** Hero (`Inquiry Hub`), `"Project Intelligence / The Blueprint."` two-column section (form on left; SLA/location badges `24 H Response Sync`, `Global Delivery Hub`, emails, phones, address, and portals on right), `Common Inquiries.` (4 FAQs), and bottom `"Ready to construct?"` CTA.
- **Form Fields Verified on `"The Blueprint."`:**
  1. `fullName` — Label: `Full Name`, `type="text"`, placeholder `"e.g. Alex Rivera"`, required.
  2. `email` — Label: `Email Address`, `type="email"`, placeholder `"alex@example.com"`, required.
  3. `company` — Label: `Company (Optional)`, `type="text"`, placeholder `"Your Organization"`, optional.
  4. `industry` — Label: `Industry (Optional)`, `type="text"`, placeholder `"e.g. Fintech, Healthcare"`, optional (plain text input, no dropdown).
  5. `message` — Label: `Your Message`, `<textarea rows="5">`, placeholder `"How can we help you architect your next chapter?"`, required.
  6. Submit button: `Send Inquiry` (`type="submit"`).

### 1.4 Context Preservation Across Inquiry Buttons
- **On `/services`:** `<main>` buttons have `href=null` and trigger three distinct in-page slide-over drawers:
  - `AI Suite Inquiry` (from Hero `Start discovery`, AI section `Inquire`, Bottom `Start discovery phase`) — asks for `Current Tech Stack`, `Primary Automation Goal` select, and `Project Brief`.
  - `IT Services Discovery` (from Custom IT `Inquire`, Bottom `Technical roadmap`) — asks for `Company Size` select, `Service Needed` select, and `Project Brief`.
  - `Growth Engineering` (from Digital marketing `Inquire`) — asks for `Monthly Ads Budget` select, `Target Audience`, and `Project Brief`.
  - **Gap:** Category track context is preserved via drawers, but the 12 individual sub-service cards have no individual inquiry CTAs and do not pre-select a sub-service inside a drawer.
- **On `/products`:**
  - **Gap Observed:** Clicking `Schedule Tour` (TenantEase) or `Audit Reputation Architecture` (Revio) scrolls to `#inquiry`, where the 3-product selector remains defaulted to `Studio` (`Request Studio Demo`) instead of auto-selecting `TenantEase` or `Revio`.
  - Clicking `Speak to an architect` navigates to plain `/contact` with no product query parameter or pre-selected context.
- **On `/contact`:** Navigating from `/` (`Start discovery` / `Start discovery phase`) or `/products` (`Speak to an architect`) lands on `/contact` with zero carried service or product context.

### 1.5 Equivalent Guided Discovery Check
- **Verified Absent:** Neither `/contact` ("The Blueprint.") nor `/services` / `/products` offers an adaptive multi-step discovery experience, business-goal-to-service/product matching, explainable recommendation rationale, explicit uncertainty/exploratory handling, or structured/downloadable project brief generation.

### 1.6 Desktop & Mobile Presentation
- **Desktop (`1440×900` & reference screenshots):** Clean editorial Bento architecture with clear visual hierarchy and distinct product accents. Minor issues observed:
  - In the `/services` reference screenshots, scrolled section headings pass tightly beneath the sticky translucent navbar.
  - `/contact` DOM contains nested `<main>` inside `<main>`.
  - Scroll-triggered rendering hides lower sections and the footer until scrolled.
- **Mobile (`375×812` on `/`, `/services`, `/contact`):** Cards stack cleanly into a single `360px` content column with `0` visible horizontal overflow, collapsible hamburger navigation (`xl:hidden`), and a persistent floating 5-tab bottom bar.

### 1.7 Visual Design Conventions
- **Palette (verified from live Tailwind v4 CSS tokens):**
  - Surfaces: `#f7fafa` (`--color-surface`), `#f1f4f4` (`--color-surface-container-low`), `#ffffff` (`--color-surface-container-lowest`), `#e6e9e9` (`--color-surface-container-high`), `#181c1d` (`--color-on-surface` / dark sections).
  - Primary Teal: `#006067` (`--color-primary`), `#007b83` (`--color-primary-container`).
  - Tertiary Gold / Amber: `#774e00` (`--color-tertiary`), `#986400` (`--color-tertiary-container`), `#ffddb3` (`--color-tertiary-fixed`).
  - Product Accents: Teal (`#006067`) for Cynbit Studio; Blue (`#12629d`) for TenantEase; Purple (`#7C3AED`) for Revio.
  - Typography & Geometry: `Plus Jakarta Sans` headings, `Manrope` body, pill buttons (`rounded-full`), rounded Bento cards (`rounded-2xl` / `rounded-3xl` / `rounded-[2rem]`), subtle borders (`#bdc9ca` at low opacity), restrained shadows, and glassmorphic sticky header.

---

## 2. Hypotheses (Inferred Opportunities, Not Directly Measured)

1. **Buyer-Language Mismatch on `/contact`:** Because `"The Blueprint."` only provides an open textarea (`Your Message`) and plain-text `Industry`, early-stage or non-technical prospects who know their operational pain point (e.g., manual document entry, multi-branch reviews, tenant billing) may struggle to identify which of Cynbit's 12 services or 3 SaaS products fit—producing vague briefs and slower sales triage.
2. **Product vs. Custom Build Ambiguity:** Prospective clients looking at Cynbit's services may not realize an existing Cynbit SaaS platform (`TenantEase`, `Revio`, or `Cynbit Studio`) already solves part of their need before commissioning bespoke development.
3. **Context Loss Friction:** Prospects clicking `Schedule Tour` (`TenantEase`), `Audit Reputation Architecture` (`Revio`), or `Speak to an architect` lose their selected product context and must restate it manually.
4. **Dual-Mode Value:** Making guided discovery *optional* inside `"The Blueprint."`—with a preserved `Quick Inquiry` toggle—can capture structured architectural context from exploratory buyers without slowing down decisive buyers.

---

## 3. Could Not Be Verified (Read-Only Audit Boundary)

- **Inquiry Submission & Backend Pipeline:** Live form validation messages, API payloads, CRM/email routing, rate limiting, and actual response times (`24 H Response Sync`) were intentionally not tested.
- **`/products` Mobile Viewport (`375×812`):** Mobile layout verification covered `/`, `/services`, and `/contact`; `/products` was inspected on desktop and reference screenshots only.
- **Secondary Website Routes:** Pages outside the four target URLs (`/case-studies`, `/bitelevate`, `/blog`, `/careers`, `/impact`, `/story`) were not audited in detail.
