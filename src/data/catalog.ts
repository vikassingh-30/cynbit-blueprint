import type { CynbitProduct, CynbitService } from "@/types/blueprint";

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
