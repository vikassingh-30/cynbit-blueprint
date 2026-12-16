import type {
  ArchitectureNode,
  ConceptualArchitecture,
  DiscoveryInput,
  RecommendationItem,
  StructuredBlueprint,
} from "@/types/blueprint";

const ARCHITECTURE_LABEL =
  "Proposed Conceptual Solution Architecture — advisory workflow projection only, not an official Cynbit technical specification.";

/**
 * Generates a deterministic, conditional conceptual solution architecture
 * tailored to the user's validated inputs and matched services/products.
 * Never fabricates vendor internals or emits detailed architecture when
 * signals are insufficient.
 */
export function projectSolutionArchitecture(
  input: DiscoveryInput,
  primary: RecommendationItem | null,
  complementary: RecommendationItem[],
  status: StructuredBlueprint["status"]
): ConceptualArchitecture {
  if (status === "insufficient-information" || !primary) {
    return {
      isReady: false,
      label: ARCHITECTURE_LABEL,
      solutionFamily: "Discovery Readiness Gate",
      title: "Architecture Deferred Pending Scoping Context",
      summary:
        "Too few concrete operational signals were provided to project a meaningful system flow. Clarify at least one workflow goal or operational bottleneck first.",
      unavailableReason:
        "Withholding conceptual architecture avoids generating a misleading generic diagram when business goals and starting systems are still open-ended.",
      nodes: [],
      linearFlowSummary: "Strategic Discovery Intake -> Clarify Core Bottleneck",
    };
  }

  const hasSupporting = (id: RecommendationItem["id"]) =>
    complementary.some((item) => item.id === id);

  const nodes: ArchitectureNode[] = [];
  let solutionFamily = primary.categoryLabel;
  let title = `${primary.name} Conceptual Flow`;
  let summary = primary.reasoning;

  switch (primary.id) {
    case "llm-automation": {
      solutionFamily = "LLM & Document Automation";
      title = "Document Ingestion to Structured Business Workflow";
      const sourceLabel =
        input.adaptive.existingWorkspaceTools === "crm-erp-api"
          ? "CRM / ERP Document Attachments"
          : "Incoming PDFs, Forms & Email";

      nodes.push({
        id: "doc-sources",
        title: sourceLabel,
        stageLabel: "01 Input Sources",
        role: "Captures unstructured files and operational requests entering daily queues.",
        purpose: "Centralizes scattered manual attachments into a single tracked intake stream.",
        relevantRequirement:
          input.adaptive.existingWorkspaceTools === "crm-erp-api"
            ? "Existing CRM/ERP tools identified as primary workspace"
            : "Manual spreadsheet, email, and document workflows",
        dependencies: ["Access permissions to source inbox or storage"],
        assumptions: ["Document formats and sample templates will be audited during discovery"],
      });

      nodes.push({
        id: "extraction-pipeline",
        title: "LLM Extraction & Classification",
        stageLabel: "02 Processing",
        role: "Parses text, normalizes key fields, and classifies request types.",
        purpose: "Replaces manual re-keying with structured, schema-checked outputs.",
        relevantRequirement: "Goal: Eliminate manual document & data entry work",
        dependencies: ["01 Input Sources"],
        assumptions: ["Field schema accuracy targets require sample-set evaluation"],
        conditionalReason:
          input.adaptive.workflowBottleneck === "internal-knowledge-search"
            ? "Adapted for internal document indexing and retrieval"
            : "Focused on structured field extraction from forms and PDFs",
      });

      nodes.push({
        id: "validation-gate",
        title: "Schema Validation & Confidence Check",
        stageLabel: "03 Guardrails",
        role: "Verifies required fields, formatting rules, and completeness.",
        purpose: "Prevents malformed records from propagating downstream.",
        relevantRequirement: "Operational reliability and auditability",
        dependencies: ["02 Processing"],
        assumptions: ["Validation tolerances defined with operations leads"],
      });

      if (
        input.clarity === "early-idea" ||
        input.maturity === "manual-spreadsheets"
      ) {
        nodes.push({
          id: "human-review",
          title: "Human Review & Exception Queue",
          stageLabel: "04 Escalation",
          role: "Routes low-confidence or edge-case records to staff before write-back.",
          purpose: "Preserves accountability while transitioning away from manual entry.",
          relevantRequirement: "Added due to early clarity or manual baseline workflows",
          dependencies: ["03 Guardrails"],
          assumptions: ["Staff review SLA and exception criteria confirmed in design phase"],
          conditionalReason: "Included for safe rollout from manual workflows",
        });
      }

      nodes.push({
        id: "target-workflow",
        title: hasSupporting("ai-stack-integration")
          ? "Existing SaaS / ERP API Write-Back"
          : "Structured Operational Destination",
        stageLabel: nodes.length >= 4 ? "05 Delivery" : "04 Delivery",
        role: "Delivers verified structured records into downstream business tools.",
        purpose: "Completes end-to-end elimination of duplicate manual entry.",
        relevantRequirement: input.currentTech?.trim() || "Target operational workflow",
        dependencies: [nodes[nodes.length - 1]!.stageLabel],
        assumptions: ["Target destination API or export format confirmed with engineering"],
      });

      summary =
        "Conditional pipeline converting unstructured documents into validated records with controlled human oversight and downstream integration.";
      break;
    }

    case "autonomous-agents":
    case "ai-voice-agents": {
      const isVoice = primary.id === "ai-voice-agents";
      solutionFamily = isVoice
        ? "AI Voice Agents"
        : "Autonomous Agents & Lead Coordination";
      title = isVoice
        ? "Voice Inquiry Intake to Coordinated Scheduling & Escalation"
        : "Multi-Channel Intake to Autonomous Qualification & Handoff";

      const channelText =
        input.adaptive.inquiryChannels && input.adaptive.inquiryChannels.length > 0
          ? input.adaptive.inquiryChannels.join(", ")
          : isVoice
            ? "Inbound / Outbound Voice Calls"
            : "Web, Email & Messaging Channels";

      nodes.push({
        id: "channel-intake",
        title: isVoice ? "Voice & Telephony Entry" : "Lead & Inquiry Channels",
        stageLabel: "01 Channel Entry",
        role: "Receives inbound customer questions, requests, or scheduling calls.",
        purpose: "Provides immediate response availability across priority touchpoints.",
        relevantRequirement: `Active channels: ${channelText}`,
        dependencies: ["Channel webhook or telephony routing access"],
        assumptions: ["Peak volume and language scope validated during discovery"],
      });

      nodes.push({
        id: "agent-orchestrator",
        title: isVoice ? "Voice Agent Intent & Routing" : "Autonomous Agent Coordinator",
        stageLabel: "02 Intelligence",
        role: "Collects missing details, answers grounded FAQs, and qualifies intent.",
        purpose: "Eliminates repetitive intake back-and-forth for internal staff.",
        relevantRequirement: `Primary goal: ${primary.name}`,
        dependencies: ["01 Channel Entry"],
        assumptions: ["Approved knowledge boundaries and tool permissions required"],
      });

      if (
        input.adaptive.repetitiveVolume === "human-handoff-critical" ||
        isVoice
      ) {
        nodes.push({
          id: "human-escalation",
          title: "Human Escalation & Warm Handoff",
          stageLabel: "03 Escalation",
          role: "Transfers nuanced, urgent, or sensitive conversations with full context.",
          purpose: "Ensures complex inquiries reach a human specialist cleanly.",
          relevantRequirement: "Selected escalation-critical handoff sensitivity",
          dependencies: ["02 Intelligence"],
          assumptions: ["Escalation triggers and live staff availability windows defined"],
          conditionalReason: "Triggered by human-handoff sensitivity or voice requirements",
        });
      }

      nodes.push({
        id: "crm-coordination",
        title: hasSupporting("crm-automation")
          ? "CRM Pipeline & Follow-Up Engine"
          : "Structured Ticket / Calendar Action",
        stageLabel: nodes.length >= 3 ? `0${nodes.length + 1} Action` : "03 Action",
        role: "Logs structured interaction summaries and triggers scheduled follow-ups.",
        purpose: "Keeps sales and support records updated automatically.",
        relevantRequirement: input.currentTech?.trim() || "Lead coordination and tracking",
        dependencies: [nodes[nodes.length - 1]!.stageLabel],
        assumptions: ["Destination CRM or calendar integration endpoints confirmed"],
      });
      break;
    }

    case "tenantease": {
      solutionFamily = "TenantEase SaaS Platform";
      title = "Centralized Property, Tenant & Rent Intelligence Ecosystem";

      nodes.push({
        id: "property-ops",
        title: "Buildings, Units & Vacancy Registry",
        stageLabel: "01 Portfolio",
        role: "Structures buildings, rooms, and real-time occupancy availability.",
        purpose: "Replaces fragmented property spreadsheets with a live unit ledger.",
        relevantRequirement: "Goal: Simplify property unit tracking and vacancy visibility",
        dependencies: ["Initial property and room inventory import"],
        assumptions: ["Existing unit records exported cleanly from spreadsheets"],
      });

      nodes.push({
        id: "tenant-profiles",
        title: "Tenant Profiles & ID Verification",
        stageLabel: "02 Onboarding",
        role: "Consolidates tenant contacts, ID documents, and occupancy history.",
        purpose: "Creates a single auditable record per tenant.",
        relevantRequirement:
          input.adaptive.propertyScope === "tenant-onboarding-audits"
            ? "Focus on digitized tenant profiles and ID verification"
            : "Core tenant lifecycle tracking",
        dependencies: ["01 Portfolio"],
        assumptions: ["Required verification document types confirmed by operator"],
      });

      nodes.push({
        id: "rent-intelligence",
        title: "Rent Tracking & Automated Reminders",
        stageLabel: "03 Billing Ops",
        role: "Monitors monthly rent status, pending dues, and automated reminders.",
        purpose: "Reduces manual payment chasing and missed due dates.",
        relevantRequirement: "Manual rent collection pain point",
        dependencies: ["02 Onboarding"],
        assumptions: ["Reminder cadence and payment reconciliation workflow reviewed"],
      });

      nodes.push({
        id: "central-dashboard",
        title:
          input.adaptive.propertyScope === "custom-property-portal"
            ? "Central Dashboard + Custom Portal Extension"
            : "Centralized Operations & Audit Dashboard",
        stageLabel: "04 Operations",
        role: "Surfaces occupancy trends, payment audits, and portfolio metrics.",
        purpose: "Gives owners and managers unified operational visibility.",
        relevantRequirement:
          input.adaptive.propertyScope === "custom-property-portal"
            ? "Requested custom portal capabilities alongside TenantEase"
            : "Centralized property operations",
        dependencies: ["03 Billing Ops"],
        assumptions: [
          input.adaptive.propertyScope === "custom-property-portal"
            ? "Custom extension APIs scoped separately after evaluating built-in TenantEase workflows"
            : "Standard TenantEase workspace meets operational requirements",
        ],
        conditionalReason:
          input.adaptive.propertyScope === "custom-property-portal"
            ? "Includes custom integration layer beyond out-of-the-box SaaS"
            : undefined,
      });
      break;
    }

    case "revio": {
      solutionFamily = "Revio Reputation SaaS";
      title = "Multi-Location Review Sync & Sentiment Intelligence Flow";

      nodes.push({
        id: "review-sources",
        title: "Google & Social Review Sources",
        stageLabel: "01 Sources",
        role: "Collects incoming ratings and customer feedback across public platforms.",
        purpose: "Eliminates manual checking of disconnected review inboxes.",
        relevantRequirement: "Goal: Manage reviews across platforms",
        dependencies: ["Verified brand/location review account connections"],
        assumptions: ["Target platforms prioritized during onboarding"],
      });

      nodes.push({
        id: "branch-sync",
        title:
          input.adaptive.reputationScope === "single-brand-feedback"
            ? "Cross-Platform Review Sync"
            : "Multi-Branch Synchronization Hub",
        stageLabel: "02 Sync",
        role: "Normalizes feedback by location/branch into one unified stream.",
        purpose: "Enables side-by-side branch comparison without manual spreadsheets.",
        relevantRequirement:
          input.adaptive.reputationScope === "single-brand-feedback"
            ? "Single-brand consolidated tracking"
            : "Multi-location brand governance",
        dependencies: ["01 Sources"],
        assumptions: ["Branch taxonomy and location mapping defined"],
      });

      nodes.push({
        id: "sentiment-response",
        title: "Sentiment Intelligence & AI Response Engine",
        stageLabel: "03 Analysis",
        role: "Tracks sentiment trends, flags potential crises, and drafts replies.",
        purpose: "Speeds up consistent, brand-safe review engagement.",
        relevantRequirement: "Automated sentiment tracking and crisis detection",
        dependencies: ["02 Sync"],
        assumptions: ["Tone guidelines and crisis escalation thresholds reviewed"],
      });

      nodes.push({
        id: "access-hierarchy",
        title: "Role-Based Monitoring (Admin / Manager / Advisor)",
        stageLabel: "04 Governance",
        role: "Separates global oversight from branch-level review response.",
        purpose: "Protects brand consistency while empowering local advisors.",
        relevantRequirement: "Multi-role governance across branches",
        dependencies: ["03 Analysis"],
        assumptions: ["User roles mapped to Admin, Manager, and Advisor tiers"],
      });
      break;
    }

    case "cynbit-studio": {
      solutionFamily = "Cynbit Studio EdTech SaaS";
      title = "Adaptive Assessment to Employability Readiness Pipeline";

      nodes.push(
        {
          id: "placement",
          title: "Placement Assessment Gate",
          stageLabel: "01 Baseline",
          role: "Identifies each learner's starting proficiency level.",
          purpose: "Tailors difficulty so learners skip material they already know.",
          relevantRequirement: "Adaptive learning & personalized paths",
          dependencies: ["Curriculum competency definitions"],
          assumptions: ["Target technical tracks and baseline benchmarks confirmed"],
        },
        {
          id: "missions",
          title: "AI Coding Missions & Code Evaluation",
          stageLabel: "02 Practice",
          role: "Delivers structured missions with real-time AI feedback on code quality.",
          purpose: "Develops logic and execution rigor through rapid iteration.",
          relevantRequirement: "Goal: Technical skill assessment & coding practice",
          dependencies: ["01 Baseline"],
          assumptions: ["Supported languages and evaluation rubrics finalized"],
        },
        {
          id: "career-prep",
          title: "Mock Interviews & Job Matcher Prep",
          stageLabel: "03 Employability",
          role: "Connects technical evaluation with interview readiness and resume tools.",
          purpose: "Prepares learners directly for technical hiring pipelines.",
          relevantRequirement: "Employability & career preparation goals",
          dependencies: ["02 Practice"],
          assumptions: ["Cohort completion milestones agreed"],
        },
        {
          id: "skill-radar",
          title:
            input.adaptive.learningScope === "custom-edtech-build"
              ? "Verified Skill Radar + Custom Portal Hooks"
              : "Verified Skill Radar & Progress Proof",
          stageLabel: "04 Proof",
          role: "Summarizes Logic, Execution, AI Review, and Quality metrics.",
          purpose: "Provides structured evidence of readiness.",
          relevantRequirement: "Transparent skill verification",
          dependencies: ["03 Employability"],
          assumptions: ["Certificate tiers or custom LMS integrations scoped"],
        }
      );
      break;
    }

    case "legacy-migration":
    case "cloud-infrastructure":
    case "backend-systems":
    case "full-stack-dev":
    case "ai-stack-integration": {
      const isLegacy =
        primary.id === "legacy-migration" ||
        input.maturity === "legacy-system" ||
        hasSupporting("legacy-migration");
      const hasCloud =
        primary.id === "cloud-infrastructure" ||
        hasSupporting("cloud-infrastructure");
      const isAiIntegration = primary.id === "ai-stack-integration";

      solutionFamily = isAiIntegration
        ? "AI Stack Integration"
        : isLegacy
          ? "Legacy Modernization & Cloud"
          : "Full-Stack & Cloud Architecture";
      title = isAiIntegration
        ? "Existing SaaS Stack to Guardrailed AI Capability Layer"
        : isLegacy
          ? "Phased Legacy Modernization to Distributed Cloud Architecture"
          : "Modular Web/Mobile Experience & Resilient Cloud Backend";

      nodes.push({
        id: "client-entry",
        title: isLegacy
          ? "Existing Monolith / Legacy Consumers"
          : input.adaptive.platformSurface === "web-and-mobile"
            ? "Web & Mobile Client Applications"
            : isAiIntegration
              ? "Existing SaaS / CRM User Workspace"
              : "Web Portal & Client Experience",
        stageLabel: "01 Experience / Entry",
        role: isLegacy
          ? "Preserves uninterrupted user access while capabilities modernize behind boundaries."
          : "Delivers responsive, accessible customer or operator interfaces.",
        purpose: "Maintains user continuity and clear task flows.",
        relevantRequirement: `Maturity: ${input.maturity}; Surface: ${input.adaptive.platformSurface ?? "adaptive"}`,
        dependencies: ["Interface and workflow audit"],
        assumptions: ["Key user journeys prioritized for Phase 1 scope"],
      });

      nodes.push({
        id: "service-boundary",
        title: isAiIntegration
          ? "AI Orchestration & Guardrail API"
          : isLegacy
            ? "Strangler / API Boundary Layer"
            : "Backend Systems & Domain APIs",
        stageLabel: "02 Core Logic",
        role: isAiIntegration
          ? "Connects existing SaaS data safely with model prompts, context, and validation."
          : "Isolates business rules, authentication, and transactional workflows.",
        purpose: "Provides secure, maintainable orchestration with clear contracts.",
        relevantRequirement: `Primary match: ${primary.name}`,
        dependencies: ["01 Experience / Entry"],
        assumptions: ["Data schemas, auth standards, and error budgets reviewed"],
      });

      if (isLegacy) {
        nodes.push({
          id: "phased-data",
          title: "Phased Data Sync & Legacy Decommissioning",
          stageLabel: "03 Migration",
          role: "Incrementally moves data models and workloads without big-bang downtime.",
          purpose: "Lowers operational risk during transition from aging monoliths.",
          relevantRequirement: "Legacy modernization / on-prem migration need",
          dependencies: ["02 Core Logic"],
          assumptions: ["Parallel-run cutover strategy and rollback criteria agreed"],
          conditionalReason: "Added specifically for legacy system modernization",
        });
      }

      nodes.push({
        id: "cloud-foundation",
        title: hasCloud
          ? "Zero-Trust AWS / Azure Cloud Foundation"
          : "Managed Deployment & Observability",
        stageLabel: isLegacy ? "04 Cloud Ops" : "03 Cloud Ops",
        role: "Hosts services with CI/CD automation, monitoring, and access controls.",
        purpose: "Supports reliable scaling across growing team or customer demand.",
        relevantRequirement:
          input.adaptive.infraState ?? input.priority ?? "Operational reliability",
        dependencies: [nodes[nodes.length - 1]!.stageLabel],
        assumptions: ["Target AWS/Azure accounts and security policies confirmed"],
      });
      break;
    }

    default: {
      solutionFamily = "Growth & Funnel Engineering";
      title = "Search & Conversion Optimization to Nurtured CRM Pipeline";
      nodes.push(
        {
          id: "discovery-surface",
          title: "Technical SEO & Landing Performance",
          stageLabel: "01 Acquisition",
          role: "Improves crawl structure, speed, and landing clarity.",
          purpose: "Brings higher-intent visitors into conversion journeys.",
          relevantRequirement: "Search visibility & conversion goal",
          dependencies: ["Site analytics and indexing baseline"],
          assumptions: ["Priority service/product landing routes identified"],
        },
        {
          id: "conversion-flow",
          title: "Behavior-Guided Conversion Funnel",
          stageLabel: "02 Capture",
          role: "Reduces form friction and preserves visitor service context.",
          purpose: "Improves clarity of incoming customer briefs.",
          relevantRequirement: "Funnel optimization focus",
          dependencies: ["01 Acquisition"],
          assumptions: ["Conversion events agreed without invasive tracking"],
        },
        {
          id: "crm-nurture",
          title: "Automated CRM Lead Routing",
          stageLabel: "03 Follow-Up",
          role: "Routes qualified inquiries systematically into team follow-up.",
          purpose: "Prevents lead drop-off after initial submission.",
          relevantRequirement: "CRM automation & pipeline follow-up",
          dependencies: ["02 Capture"],
          assumptions: ["Target CRM destination fields confirmed"],
        }
      );
      break;
    }
  }

  return {
    isReady: true,
    label: ARCHITECTURE_LABEL,
    solutionFamily,
    title,
    summary,
    nodes,
    linearFlowSummary: nodes.map((n) => n.title).join(" -> "),
  };
}
