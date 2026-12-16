import type {
  BusinessObjectiveId,
  ClarityLevelId,
  CynbitProduct,
  CynbitService,
  DemoScenarioPreset,
  ExistingWorkspaceToolId,
  GrowthFocusId,
  IndustryId,
  InfraStateId,
  InquiryChannelId,
  LearningScopeId,
  MaturityId,
  PlatformSurfaceId,
  PrimaryPainAreaId,
  ProductId,
  ProjectPriorityId,
  PropertyScopeId,
  RepetitiveVolumeId,
  ReputationScopeId,
  ServiceId,
  ServiceTrackId,
  TeamScaleId,
  TimelineHorizonId,
  WorkflowBottleneckId,
} from "@/types/blueprint";

/**
 * Service and product catalog grounded strictly in verified public copy from
 * https://cynbit.in/services and https://cynbit.in/products (audited 2026-12-16).
 * No unverified pricing, SLAs, or delivery guarantees are included.
 */
export const CYNBIT_SERVICES: readonly CynbitService[] = [
  {
    id: "autonomous-agents",
    name: "Autonomous Agents",
    track: "ai-automation",
    trackLabel: "AI Automation Suite",
    summary: "Smart AI assistants that manage leads and coordination.",
    idealFor: [
      "Automated lead qualification and follow-up routing",
      "Multi-step internal coordination across tools",
      "Replacing repetitive intake triage with structured workflows",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "llm-automation",
    name: "LLM Automation",
    track: "ai-automation",
    trackLabel: "AI Automation Suite",
    summary: "Automate manual data entry and document handling with AI.",
    idealFor: [
      "Document parsing, extraction, and structured summaries",
      "Eliminating manual spreadsheet or form re-entry",
      "Knowledge retrieval and content classification workflows",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "ai-voice-agents",
    name: "AI Voice Agents",
    track: "ai-automation",
    trackLabel: "AI Automation Suite",
    summary:
      "Advanced voice-driven AI for seamless human-machine communication.",
    idealFor: [
      "Inbound or outbound phone triage and appointment routing",
      "High-volume spoken customer support inquiries",
      "Voice-assisted operational updates and scheduling",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "ai-stack-integration",
    name: "AI Stack Integration",
    track: "ai-automation",
    trackLabel: "AI Automation Suite",
    summary: "Embedding intelligence into your existing SaaS stack.",
    idealFor: [
      "Adding AI capabilities inside an existing CRM, ERP, or SaaS product",
      "Connecting external models safely to internal APIs",
      "Enhancing current software without rebuilding from scratch",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "full-stack-dev",
    name: "Full-Stack Development",
    track: "custom-it",
    trackLabel: "Custom IT & Cloud Solutions",
    summary: "Scalable Web & Mobile platforms built with modern rigor.",
    idealFor: [
      "Launching a new web application, portal, or SaaS MVP",
      "Customer-facing dashboards and cross-platform experiences",
      "End-to-end delivery from interface design to deployment",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "backend-systems",
    name: "Backend Systems",
    track: "custom-it",
    trackLabel: "Custom IT & Cloud Solutions",
    summary:
      "Secure backend architecture engineered for high availability and low friction.",
    idealFor: [
      "Resilient API layers, authentication, and core data workflows",
      "Multi-service orchestration and performance bottlenecks",
      "Hardening reliability for growing transactional workloads",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "cloud-infrastructure",
    name: "Cloud Infrastructure",
    track: "custom-it",
    trackLabel: "Custom IT & Cloud Solutions",
    summary:
      "Deployment across AWS and Azure with zero-trust security practices.",
    idealFor: [
      "Containerized cloud scaling, CI/CD pipelines, and observability",
      "Zero-trust network and access posture across AWS or Azure",
      "Preparing infrastructure for multi-region or enterprise growth",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "legacy-migration",
    name: "Legacy Migration",
    track: "custom-it",
    trackLabel: "Custom IT & Cloud Solutions",
    summary: "Modernizing monoliths into agile, distributed systems.",
    idealFor: [
      "Untangling aging monoliths that slow feature releases",
      "Phased migration of legacy databases and workflows",
      "Incremental re-architecture with minimal operational disruption",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "technical-seo",
    name: "Technical SEO",
    track: "growth-engineering",
    trackLabel: "Digital Marketing & Growth",
    summary:
      "Infrastructure optimization to strengthen search visibility and platform performance.",
    idealFor: [
      "Structured search architecture, Core Web Vitals, and indexing",
      "Organic discovery growth for SaaS and service platforms",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "crm-automation",
    name: "CRM Automation",
    track: "growth-engineering",
    trackLabel: "Digital Marketing & Growth",
    summary: "Engines that nurture leads into loyal advocates automatically.",
    idealFor: [
      "Automated lifecycle follow-ups and pipeline hygiene",
      "Connecting inquiry capture directly into CRM stages",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "funnel-optimization",
    name: "Funnel Optimization",
    track: "growth-engineering",
    trackLabel: "Digital Marketing & Growth",
    summary:
      "High-conversion landing flows driven by observed user behavior.",
    idealFor: [
      "Reducing inquiry drop-off across multi-step user journeys",
      "Experimentation and conversion clarity on key entry pages",
    ],
    verifiedSourcePath: "/services",
  },
  {
    id: "performance-ads",
    name: "Performance Ads",
    track: "growth-engineering",
    trackLabel: "Digital Marketing & Growth",
    summary:
      "Strategic Google & Meta campaigns focused on measurable lead generation.",
    idealFor: [
      "Paid demand generation paired with conversion-ready landing pages",
    ],
    verifiedSourcePath: "/services",
  },
] as const;

export const CYNBIT_PRODUCTS: readonly CynbitProduct[] = [
  {
    id: "cynbit-studio",
    name: "Cynbit Studio",
    tagline: "AI-Powered Career Growth Lab",
    categoryLabel: "Flagship EdTech SaaS",
    accentHex: "#006067",
    summary:
      "Adaptive learning and AI code evaluation platform moving learners from placement assessments and coding missions to employability readiness.",
    keyCapabilities: [
      "Placement Assessment",
      "AI Coding Missions",
      "AI Code Evaluation",
      "AI Mentor Support",
      "AI Mock Interviews & Skill Radar",
    ],
    verifiedSourcePath: "/products",
  },
  {
    id: "tenantease",
    name: "TenantEase",
    tagline: "Smart Property & Tenant Management Platform",
    categoryLabel: "Flagship Property SaaS",
    accentHex: "#12629d",
    summary:
      "Centralized property operations system replacing manual tracking across unit vacancy, tenant profiles, and automated rent reminders.",
    keyCapabilities: [
      "Rent & Payment Intelligence",
      "Auto Reminders & Payment Audit",
      "Unit & Room Vacancy Tracking",
      "Tenant Profiles & ID Verification",
      "Business Dashboard",
    ],
    verifiedSourcePath: "/products",
  },
  {
    id: "revio",
    name: "Revio",
    tagline: "AI Reputation & Sentiment Hub",
    categoryLabel: "Flagship Reputation AI",
    accentHex: "#7C3AED",
    summary:
      "Multi-location review management system unifying cross-platform feedback sync, AI-drafted responses, sentiment tracking, and crisis detection.",
    keyCapabilities: [
      "Cross-Platform Review Sync",
      "AI Response Engine",
      "Sentiment Intelligence & Crisis Detection",
      "Multi-Location Control",
      "Role-Based Access Hierarchy (Admin / Manager / Advisor)",
    ],
    verifiedSourcePath: "/products",
  },
] as const;

export const CYNBIT_DELIVERY_LIFECYCLE: readonly string[] = [
  "01 Strategic Audit",
  "02 Blueprint Phase",
  "03 High-Fidelity Design",
  "04 Technical Implementation",
  "05 Quality & Integrity Check",
  "06 Deployment & Evolution",
] as const;

export const SERVICE_TRACK_LABELS: Record<ServiceTrackId, string> = {
  "ai-automation": "AI Automation Suite",
  "custom-it": "Custom IT & Cloud Solutions",
  "growth-engineering": "Digital Marketing & Growth",
};

export interface LabeledOption<T extends string> {
  id: T;
  label: string;
  description?: string;
}

export const OBJECTIVE_OPTIONS: readonly LabeledOption<BusinessObjectiveId>[] = [
  {
    id: "lead-automation",
    label: "Automate lead response & customer coordination",
    description:
      "Handle repetitive inquiries, qualification, and follow-up handoffs faster.",
  },
  {
    id: "document-processing",
    label: "Eliminate manual document & data entry work",
    description:
      "Extract, classify, and route data from PDFs, emails, or forms automatically.",
  },
  {
    id: "voice-support",
    label: "Automate phone inquiries or voice scheduling",
    description:
      "Streamline inbound or outbound calls with natural voice routing and escalation.",
  },
  {
    id: "embed-ai",
    label: "Add AI features inside our existing software",
    description:
      "Connect intelligent workflows to an existing CRM, ERP, or SaaS product.",
  },
  {
    id: "build-platform",
    label: "Build a new web, mobile, or customer portal",
    description:
      "Launch a custom application, client dashboard, or end-to-end digital platform.",
  },
  {
    id: "scale-cloud",
    label: "Improve backend reliability, APIs & cloud security",
    description:
      "Harden backend systems and scale deployments on AWS or Azure.",
  },
  {
    id: "modernize-legacy",
    label: "Modernize an aging monolith or legacy software",
    description:
      "Replace brittle legacy workflows with maintainable distributed systems.",
  },
  {
    id: "property-operations",
    label: "Centralize property units, tenants & rent collection",
    description:
      "Replace spreadsheets with automated tenant records, vacancy views, and rent reminders.",
  },
  {
    id: "reputation-management",
    label: "Manage customer reviews & multi-location sentiment",
    description:
      "Unify cross-platform reviews, AI-assisted replies, and branch-level governance.",
  },
  {
    id: "career-skill-platform",
    label: "Run technical skill assessments or career readiness",
    description:
      "Deliver placement assessments, AI coding evaluation, and structured learner paths.",
  },
  {
    id: "search-conversion",
    label: "Grow search visibility & inquiry conversion funnels",
    description:
      "Strengthen technical SEO, lead nurturing workflows, and conversion performance.",
  },
  {
    id: "unsure",
    label: "Not sure yet — help us clarify the right path",
    description:
      "Share your situation step by step and receive exploratory guidance.",
  },
] as const;

export const INDUSTRY_OPTIONS: readonly LabeledOption<IndustryId>[] = [
  { id: "saas-technology", label: "SaaS / Software & Technology" },
  { id: "real-estate-property", label: "Real Estate & Property Operations" },
  {
    id: "hospitality-retail-multilocation",
    label: "Multi-Location Retail, Clinics & Hospitality",
  },
  { id: "education-edtech", label: "Education, Training & EdTech" },
  { id: "fintech-financial", label: "Fintech & Financial Operations" },
  { id: "healthcare", label: "Healthcare & Wellness" },
  { id: "professional-services", label: "Professional Services & Agencies" },
  { id: "logistics-operations", label: "Logistics & Field Operations" },
  { id: "other", label: "Other (specify)" },
  { id: "not-sure", label: "Not sure / Prefer not to say" },
] as const;

export const MATURITY_OPTIONS: readonly LabeledOption<MaturityId>[] = [
  {
    id: "idea-early",
    label: "Early stage / New initiative",
    description: "Validating requirements before building or procuring tools.",
  },
  {
    id: "manual-spreadsheets",
    label: "Manual workflows & spreadsheets",
    description: "Teams rely heavily on email, calls, or manual copy-paste.",
  },
  {
    id: "growing-saas-stack",
    label: "Active software or SaaS stack",
    description: "Core tools exist; looking to integrate AI or scale reliability.",
  },
  {
    id: "legacy-system",
    label: "Aging monolith or legacy platform",
    description: "Existing software creates bottlenecks or maintenance risk.",
  },
  {
    id: "not-sure",
    label: "Not sure / Need assessment",
    description: "Open to technical discovery to evaluate current readiness.",
  },
] as const;

export const INQUIRY_CHANNEL_OPTIONS: readonly LabeledOption<InquiryChannelId>[] = [
  { id: "web-chat", label: "Website chat or portal" },
  { id: "email-forms", label: "Email & contact forms" },
  { id: "phone-voice", label: "Phone / voice calls" },
  { id: "whatsapp-crm", label: "Messaging / CRM inbox" },
  { id: "not-sure", label: "Not sure yet" },
] as const;

export const REPETITIVE_VOLUME_OPTIONS: readonly LabeledOption<RepetitiveVolumeId>[] =
  [
    {
      id: "high-repetitive",
      label: "High volume of repetitive FAQ, intake, or scheduling requests",
    },
    {
      id: "moderate",
      label: "Moderate volume across multiple team handoffs",
    },
    {
      id: "human-handoff-critical",
      label: "Complex cases requiring strict human escalation paths",
    },
    { id: "not-sure", label: "Not sure yet" },
  ] as const;

export const WORKFLOW_BOTTLENECK_OPTIONS: readonly LabeledOption<WorkflowBottleneckId>[] =
  [
    {
      id: "pdfs-invoices-forms",
      label: "Manual PDFs, invoices, forms, or document re-entry",
    },
    {
      id: "internal-knowledge-search",
      label: "Finding answers across internal docs or knowledge bases",
    },
    {
      id: "tool-to-tool-sync",
      label: "Connecting external data cleanly into existing APIs or CRMs",
    },
    {
      id: "product-ai-feature",
      label: "Embedding an AI assistant or workflow inside an existing SaaS",
    },
    { id: "not-sure", label: "Not sure yet" },
  ] as const;

export const WORKSPACE_TOOL_OPTIONS: readonly LabeledOption<ExistingWorkspaceToolId>[] =
  [
    { id: "spreadsheets-email", label: "Spreadsheets, shared drives & email" },
    { id: "crm-erp-api", label: "Existing CRM, ERP, or third-party APIs" },
    { id: "custom-saas", label: "Custom web application or internal SaaS" },
    { id: "not-sure", label: "Unknown / Not sure" },
  ] as const;

export const PLATFORM_SURFACE_OPTIONS: readonly LabeledOption<PlatformSurfaceId>[] =
  [
    { id: "web-portal", label: "Web application or operations dashboard" },
    { id: "web-and-mobile", label: "Both web and mobile experiences" },
    { id: "api-backend-only", label: "Core APIs, services & data layer" },
    {
      id: "monolith-modernization",
      label: "Breaking apart or migrating an existing monolith",
    },
    { id: "not-sure", label: "Not sure yet" },
  ] as const;

export const INFRA_STATE_OPTIONS: readonly LabeledOption<InfraStateId>[] = [
  { id: "greenfield-aws-azure", label: "Starting fresh (open to AWS or Azure)" },
  { id: "existing-aws-azure", label: "Already on AWS or Azure, need scale" },
  { id: "on-prem-or-legacy", label: "On-prem, shared hosting, or legacy servers" },
  {
    id: "needs-security-hardening",
    label: "Reliability, zero-trust security, or uptime bottlenecks",
  },
  { id: "not-sure", label: "Unknown / Need cloud audit" },
] as const;

export const PROPERTY_SCOPE_OPTIONS: readonly LabeledOption<PropertyScopeId>[] =
  [
    {
      id: "multi-unit-rent-tracking",
      label: "Track buildings/rooms, vacancy status & automated rent reminders",
    },
    {
      id: "tenant-onboarding-audits",
      label: "Digitize tenant profiles, ID verification & payment audit history",
    },
    {
      id: "custom-property-portal",
      label: "Need custom integrations alongside property management",
    },
    { id: "not-sure", label: "Not sure yet" },
  ] as const;

export const REPUTATION_SCOPE_OPTIONS: readonly LabeledOption<ReputationScopeId>[] =
  [
    {
      id: "multi-branch-sync",
      label: "Sync Google & social reviews across multiple branches",
    },
    {
      id: "ai-response-and-crisis",
      label: "AI-drafted review replies, sentiment tracking & crisis alerts",
    },
    {
      id: "single-brand-feedback",
      label: "Centralize feedback and role permissions for one brand",
    },
    { id: "not-sure", label: "Not sure yet" },
  ] as const;

export const LEARNING_SCOPE_OPTIONS: readonly LabeledOption<LearningScopeId>[] = [
  {
    id: "adaptive-coding-assessments",
    label: "Placement assessments, adaptive coding missions & AI code review",
  },
  {
    id: "employability-career-suite",
    label: "Mock interviews, resume optimization & verified Skill Radar",
  },
  {
    id: "custom-edtech-build",
    label: "Need custom EdTech platform engineering beyond off-the-shelf",
  },
  { id: "not-sure", label: "Not sure yet" },
] as const;

export const GROWTH_FOCUS_OPTIONS: readonly LabeledOption<GrowthFocusId>[] = [
  {
    id: "organic-technical-seo",
    label: "Technical SEO architecture & organic search growth",
  },
  {
    id: "funnel-conversion-ux",
    label: "Landing flow optimization & conversion clarity",
  },
  {
    id: "paid-acquisition-crm",
    label: "Performance ads paired with automated CRM nurturing",
  },
  { id: "not-sure", label: "Not sure yet" },
] as const;

export const PRIMARY_PAIN_AREA_OPTIONS: readonly LabeledOption<PrimaryPainAreaId>[] =
  [
    {
      id: "too-much-manual-work",
      label: "Too much manual data entry or document handling",
    },
    {
      id: "customer-response-delays",
      label: "Slow customer replies, missed leads, or phone bottlenecks",
    },
    {
      id: "software-scalability-limits",
      label: "Existing software is slow, fragile, or hard to maintain",
    },
    {
      id: "industry-operations-tool",
      label: "Need an operational system for properties, reviews, or training",
    },
    { id: "not-sure", label: "Still exploring — show me what to prepare first" },
  ] as const;

export const TEAM_SCALE_OPTIONS: readonly LabeledOption<TeamScaleId>[] = [
  { id: "1-10", label: "1–10 people (Small team / early startup)" },
  { id: "11-50", label: "11–50 people (Growing business)" },
  { id: "51-200", label: "51–200 people (Mid-size organization)" },
  { id: "200+", label: "200+ people (Multi-team / enterprise)" },
  { id: "not-sure", label: "Prefer not to say / Not sure" },
] as const;

export const TIMELINE_OPTIONS: readonly LabeledOption<TimelineHorizonId>[] = [
  { id: "exploratory", label: "Exploratory / Researching options" },
  { id: "1-2-months", label: "Near-term pilot (1–2 months target)" },
  { id: "3-6-months", label: "Structured rollout (3–6 months target)" },
  { id: "flexible-unsure", label: "Flexible / Need Cynbit guidance" },
] as const;

export const PRIORITY_OPTIONS: readonly LabeledOption<ProjectPriorityId>[] = [
  { id: "eliminate-manual-work", label: "Eliminate manual operational bottlenecks" },
  { id: "speed-to-pilot", label: "Validate a focused pilot quickly" },
  { id: "reliability-security", label: "Prioritize reliability & security posture" },
  { id: "product-over-custom", label: "Adopt existing SaaS platform before custom build" },
  { id: "balanced-unsure", label: "Balanced / Not sure yet" },
] as const;

export const CLARITY_OPTIONS: readonly LabeledOption<ClarityLevelId>[] = [
  { id: "clear-scope", label: "Clear scope — ready for technical scoping" },
  {
    id: "goal-known-need-options",
    label: "Clear business goal — need architecture options",
  },
  { id: "early-idea", label: "Early concept — need strategic discovery" },
] as const;

export const DEMO_SCENARIOS: readonly DemoScenarioPreset[] = [
  {
    id: "property-manager",
    title: "Property & Rent Operations",
    badge: "Property Ops",
    summary:
      "Property manager struggling with manual rent tracking, spreadsheets, and unit vacancy updates.",
    input: {
      objectives: ["property-operations"],
      industry: "real-estate-property",
      maturity: "manual-spreadsheets",
      adaptive: {
        propertyScope: "multi-unit-rent-tracking",
      },
      teamScale: "11-50",
      timeline: "1-2-months",
      priority: "product-over-custom",
      clarity: "goal-known-need-options",
      currentTech: "Spreadsheets, WhatsApp messages, manual bank ledger checks",
      projectNotes:
        "Managing multiple buildings and rooms manually; rent reminders are missed and vacancy status is fragmented.",
    },
  },
  {
    id: "multi-location-reviews",
    title: "Multi-Location Review Sync",
    badge: "Reputation AI",
    summary:
      "Multi-branch business falling behind on Google and social reviews without branch-level oversight.",
    input: {
      objectives: ["reputation-management"],
      industry: "hospitality-retail-multilocation",
      maturity: "growing-saas-stack",
      adaptive: {
        reputationScope: "multi-branch-sync",
      },
      teamScale: "51-200",
      timeline: "1-2-months",
      priority: "product-over-custom",
      clarity: "goal-known-need-options",
      currentTech: "Google Business Profiles across 14 branches, separate social inboxes",
      projectNotes:
        "Branch managers need local visibility while headquarters monitors overall sentiment and negative-review escalation.",
    },
  },
  {
    id: "document-automation",
    title: "Automated Document Handling",
    badge: "AI Workflow",
    summary:
      "Operations team re-keying PDFs, invoices, and intake forms manually between email and spreadsheets.",
    input: {
      objectives: ["document-processing", "embed-ai"],
      industry: "fintech-financial",
      maturity: "manual-spreadsheets",
      adaptive: {
        workflowBottleneck: "pdfs-invoices-forms",
        existingWorkspaceTools: "spreadsheets-email",
      },
      teamScale: "11-50",
      timeline: "3-6-months",
      priority: "eliminate-manual-work",
      clarity: "goal-known-need-options",
      currentTech: "Shared email inboxes, PDF attachments, internal billing spreadsheets",
      projectNotes:
        "Staff spend hours manually transcribing client intake PDFs and verifying fields before uploading to our internal system.",
    },
  },
] as const;

export function getServiceById(id: ServiceId): CynbitService | undefined {
  return CYNBIT_SERVICES.find((service) => service.id === id);
}

export function getProductById(id: ProductId): CynbitProduct | undefined {
  return CYNBIT_PRODUCTS.find((product) => product.id === id);
}
