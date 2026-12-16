import {
  CLARITY_OPTIONS,
  CYNBIT_DELIVERY_LIFECYCLE,
  CYNBIT_PRODUCTS,
  CYNBIT_SERVICES,
  INDUSTRY_OPTIONS,
  MATURITY_OPTIONS,
  OBJECTIVE_OPTIONS,
  PRIORITY_OPTIONS,
  TEAM_SCALE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/data/catalog";
import { projectSolutionArchitecture } from "@/lib/blueprint/architecture";
import { isAutomationEstimatorRelevant } from "@/lib/blueprint/estimator";
import { generateImplementationRoadmap } from "@/lib/blueprint/roadmap";
import {
  getActiveAdaptiveGroups,
  pruneAdaptiveSignals,
} from "@/lib/validation/blueprint";
import type {
  DiscoveryInput,
  ProductId,
  RecommendationItem,
  ServiceId,
  StructuredBlueprint,
} from "@/types/blueprint";

type CatalogId = ServiceId | ProductId;

interface CandidateAccumulator {
  kind: "service" | "product";
  id: CatalogId;
  name: string;
  categoryLabel: string;
  catalogIndex: number;
  summary: string;
  scopeItems: string[];
  rawScore: number;
  factors: string[];
  matchesContext: boolean;
}

const PROTOTYPE_DISCLAIMER =
  "Independent assessment prototype guidance — not an official Cynbit Technologies quotation, SLA, or delivery guarantee. Final architecture and estimates require Cynbit technical scoping.";

const SCORE_EXPLANATION_NOTE =
  "Relevance scores (0–100) reflect deterministic weighted rules matched against your structured goals and operational signals — not probabilities or statistically calibrated confidence.";

function findOptionLabel<T extends string>(
  options: readonly { id: T; label: string }[],
  id: T
): string {
  return options.find((item) => item.id === id)?.label ?? id;
}

function createAccumulators(): Map<CatalogId, CandidateAccumulator> {
  const map = new Map<CatalogId, CandidateAccumulator>();
  let index = 0;

  for (const product of CYNBIT_PRODUCTS) {
    map.set(product.id, {
      kind: "product",
      id: product.id,
      name: product.name,
      categoryLabel: `${product.categoryLabel} (${product.tagline})`,
      catalogIndex: index++,
      summary: product.summary,
      scopeItems: product.keyCapabilities.slice(0, 4),
      rawScore: 0,
      factors: [],
      matchesContext: false,
    });
  }

  for (const service of CYNBIT_SERVICES) {
    map.set(service.id, {
      kind: "service",
      id: service.id,
      name: service.name,
      categoryLabel: service.trackLabel,
      catalogIndex: index++,
      summary: service.summary,
      scopeItems: service.idealFor.slice(0, 3),
      rawScore: 0,
      factors: [],
      matchesContext: false,
    });
  }

  return map;
}

function addSignal(
  map: Map<CatalogId, CandidateAccumulator>,
  id: CatalogId,
  points: number,
  reason: string
) {
  const entry = map.get(id);
  if (!entry) return;
  entry.rawScore += points;
  if (!entry.factors.includes(reason)) {
    entry.factors.push(reason);
  }
}

function countMeaningfulSignals(
  input: DiscoveryInput,
  prunedAdaptive: DiscoveryInput["adaptive"]
): number {
  let count = 0;
  const concreteObjectives = input.objectives.filter((o) => o !== "unsure");
  count += concreteObjectives.length;

  if (input.maturity !== "not-sure") count += 1;
  if (input.industry !== "not-sure") count += 1;
  if (input.entryContext) count += 1;

  if (
    prunedAdaptive.primaryPainArea &&
    prunedAdaptive.primaryPainArea !== "not-sure"
  ) {
    count += 1;
  }

  const adaptiveValues = [
    prunedAdaptive.repetitiveVolume,
    prunedAdaptive.workflowBottleneck,
    prunedAdaptive.existingWorkspaceTools,
    prunedAdaptive.platformSurface,
    prunedAdaptive.infraState,
    prunedAdaptive.propertyScope,
    prunedAdaptive.reputationScope,
    prunedAdaptive.learningScope,
    prunedAdaptive.growthFocus,
  ];
  for (const val of adaptiveValues) {
    if (val && val !== "not-sure") count += 1;
  }

  if (
    prunedAdaptive.inquiryChannels &&
    prunedAdaptive.inquiryChannels.some((c) => c !== "not-sure")
  ) {
    count += 1;
  }

  return count;
}

function buildReasoning(candidate: CandidateAccumulator): string {
  const topFactors = candidate.factors.slice(0, 2).join("; ");
  if (!topFactors) {
    return `${candidate.summary} Recommended for exploratory technical alignment.`;
  }
  return `${candidate.summary} Matched because: ${topFactors}.`;
}

export function generateBlueprint(
  input: DiscoveryInput,
  generatedAtIso = new Date().toISOString()
): StructuredBlueprint {
  const activeGroups = getActiveAdaptiveGroups({
    objectives: input.objectives,
    industry: input.industry,
    maturity: input.maturity,
    entryContext: input.entryContext,
  });

  const adaptive = pruneAdaptiveSignals(input.adaptive, activeGroups);
  const concreteObjectives = input.objectives.filter((o) => o !== "unsure");
  const hasUnsureObjective = input.objectives.includes("unsure");

  const industryDisplay =
    input.industry === "other" && input.industryOther?.trim()
      ? `Other (${input.industryOther.trim()})`
      : findOptionLabel(INDUSTRY_OPTIONS, input.industry);

  const capturedRequirements: Array<{ label: string; value: string }> = [
    {
      label: "Primary Objectives",
      value: input.objectives
        .map((id) => findOptionLabel(OBJECTIVE_OPTIONS, id))
        .join(" | "),
    },
    { label: "Industry", value: industryDisplay },
    {
      label: "Current Maturity",
      value: findOptionLabel(MATURITY_OPTIONS, input.maturity),
    },
    {
      label: "Team / Operational Scale",
      value: findOptionLabel(TEAM_SCALE_OPTIONS, input.teamScale),
    },
    {
      label: "Timeline Preference",
      value: findOptionLabel(TIMELINE_OPTIONS, input.timeline),
    },
    {
      label: "Project Priority",
      value: findOptionLabel(PRIORITY_OPTIONS, input.priority),
    },
    {
      label: "Requirement Clarity",
      value: findOptionLabel(CLARITY_OPTIONS, input.clarity),
    },
  ];

  if (input.entryContext) {
    capturedRequirements.unshift({
      label: "Originating Context Preference",
      value: `${input.entryContext.label} (${input.entryContext.kind})`,
    });
  }
  if (input.currentTech?.trim()) {
    capturedRequirements.push({
      label: "Current Technology / Tools",
      value: input.currentTech.trim(),
    });
  }
  if (input.optionalBudgetNote?.trim()) {
    capturedRequirements.push({
      label: "User-Provided Budget Context",
      value: input.optionalBudgetNote.trim(),
    });
  }
  if (input.projectNotes?.trim()) {
    capturedRequirements.push({
      label: "Additional Notes",
      value: input.projectNotes.trim(),
    });
  }

  const assumptionsAndUnknowns: string[] = [];
  const openQuestions: string[] = [];

  if (hasUnsureObjective && concreteObjectives.length > 0) {
    assumptionsAndUnknowns.push(
      "Both 'Not sure yet' and specific goals were selected; scoring prioritizes your concrete objectives while preserving exploratory questions."
    );
  }
  if (input.industry === "not-sure") {
    openQuestions.push(
      "Which industry regulations, domain workflows, or compliance standards apply to your organization?"
    );
  }
  if (input.maturity === "not-sure") {
    openQuestions.push(
      "Are teams currently operating on spreadsheets/manual tools, an active SaaS stack, or a legacy codebase?"
    );
  }
  if (input.teamScale === "not-sure") {
    openQuestions.push(
      "Approximately how many staff members, operators, or end users will interact with the solution?"
    );
  }
  if (!input.currentTech?.trim()) {
    openQuestions.push(
      "Which existing systems (CRM, database, cloud provider, or spreadsheets) need to connect or migrate?"
    );
  }

  const meaningfulSignalCount = countMeaningfulSignals(input, adaptive);
  const onlyUnsureNoPain =
    concreteObjectives.length === 0 &&
    (!adaptive.primaryPainArea || adaptive.primaryPainArea === "not-sure") &&
    input.maturity === "not-sure" &&
    !input.entryContext;

  if (onlyUnsureNoPain || meaningfulSignalCount === 0) {
    return {
      status: "insufficient-information",
      generatedAtIso,
      prototypeDisclaimer: PROTOTYPE_DISCLAIMER,
      scoreExplanationNote: SCORE_EXPLANATION_NOTE,
      clarityAssessment: "exploratory",
      businessObjectiveSummary:
        "Requirements are still exploratory. Not enough operational signal was provided to recommend a specific Cynbit service or SaaS product without risking an arbitrary guess.",
      primaryRecommendation: null,
      complementaryRecommendations: [],
      productMatches: [],
      suggestedScope: [
        "Conduct a short 01 Strategic Audit session to map top manual bottlenecks, existing tools, and near-term operational goals.",
        "Identify whether an off-the-shelf Cynbit platform (TenantEase, Revio, or Cynbit Studio) fits before scoping custom engineering.",
      ],
      capturedRequirements,
      assumptionsAndUnknowns: [
        "Insufficient concrete signals were provided across objectives, maturity, and adaptive follow-ups.",
        "This engine intentionally withholds forced service prescriptions when inputs are still open-ended.",
      ],
      openQuestions: [
        "Which single recurring workflow or customer touchpoint currently consumes the most manual staff hours?",
        "Are you looking to automate an existing workflow, build a new product, modernize legacy software, or evaluate a SaaS tool?",
        ...openQuestions,
      ],
      suggestedDeliveryPhases: [
        CYNBIT_DELIVERY_LIFECYCLE[0]!,
        CYNBIT_DELIVERY_LIFECYCLE[1]!,
      ],
      recommendedNextSteps: [
        "Return to Step 1 or Step 2 to select at least one primary pain area or business goal and regenerate.",
        "Alternatively, download this discovery checklist or share your initial context via Quick Inquiry.",
      ],
      architecture: projectSolutionArchitecture(
        input,
        null,
        [],
        "insufficient-information"
      ),
      roadmap: generateImplementationRoadmap(
        input,
        null,
        [],
        "insufficient-information"
      ),
      impactEstimatorRelevant: false,
    };
  }

  const candidates = createAccumulators();

  // 1. Primary Business Objectives
  for (const objective of input.objectives) {
    switch (objective) {
      case "property-operations":
        addSignal(
          candidates,
          "tenantease",
          48,
          "Goal centers on property units, tenant records, and automated rent tracking"
        );
        addSignal(
          candidates,
          "full-stack-dev",
          16,
          "Supports custom property workflows if tailored portals are needed"
        );
        addSignal(
          candidates,
          "backend-systems",
          10,
          "Supports secure tenant data and ledger reliability for custom builds"
        );
        break;

      case "reputation-management":
        addSignal(
          candidates,
          "revio",
          48,
          "Goal centers on online review sync, sentiment insights, and multi-location oversight"
        );
        addSignal(
          candidates,
          "ai-stack-integration",
          14,
          "Supports connecting AI sentiment or review workflows into existing CRM tools"
        );
        addSignal(
          candidates,
          "crm-automation",
          12,
          "Supports follow-up loops linking customer satisfaction to CRM nurturing"
        );
        break;

      case "career-skill-platform":
        addSignal(
          candidates,
          "cynbit-studio",
          48,
          "Goal aligns with adaptive coding missions, placement assessments, and career readiness"
        );
        addSignal(
          candidates,
          "llm-automation",
          14,
          "Supports automated rubric grading and learning content workflows"
        );
        addSignal(
          candidates,
          "full-stack-dev",
          14,
          "Supports custom learner portals if an organization needs bespoke EdTech features"
        );
        break;

      case "document-processing":
        addSignal(
          candidates,
          "llm-automation",
          46,
          "Goal targets eliminating manual document handling and repetitive data entry"
        );
        addSignal(
          candidates,
          "ai-stack-integration",
          18,
          "Supports pushing extracted document fields into existing software stacks"
        );
        addSignal(
          candidates,
          "backend-systems",
          10,
          "Supports reliable document ingestion queues and audit storage"
        );
        break;

      case "lead-automation":
        addSignal(
          candidates,
          "autonomous-agents",
          46,
          "Goal focuses on smart intake coordination, lead qualification, and response speed"
        );
        addSignal(
          candidates,
          "crm-automation",
          22,
          "Supports structured follow-up sequences inside sales pipelines"
        );
        addSignal(
          candidates,
          "ai-stack-integration",
          14,
          "Supports embedding agent actions inside current customer tools"
        );
        break;

      case "voice-support":
        addSignal(
          candidates,
          "ai-voice-agents",
          48,
          "Goal targets voice-driven customer communication, phone triage, or scheduling"
        );
        addSignal(
          candidates,
          "autonomous-agents",
          20,
          "Supports multi-step coordination after voice intake completes"
        );
        addSignal(
          candidates,
          "backend-systems",
          10,
          "Supports reliable webhook routing and escalation state management"
        );
        break;

      case "embed-ai":
        addSignal(
          candidates,
          "ai-stack-integration",
          46,
          "Goal focuses on embedding AI intelligence inside existing software without a full rebuild"
        );
        addSignal(
          candidates,
          "llm-automation",
          18,
          "Supports structured extraction, summarization, and classification pipelines"
        );
        addSignal(
          candidates,
          "backend-systems",
          14,
          "Supports secure internal API integration and model guardrails"
        );
        break;

      case "build-platform":
        addSignal(
          candidates,
          "full-stack-dev",
          46,
          "Goal involves building a scalable web, mobile, or customer-facing application"
        );
        addSignal(
          candidates,
          "backend-systems",
          24,
          "Supports secure core APIs and business data architecture"
        );
        addSignal(
          candidates,
          "cloud-infrastructure",
          16,
          "Supports production deployment, CI/CD, and cloud security foundations"
        );
        break;

      case "scale-cloud":
        addSignal(
          candidates,
          "cloud-infrastructure",
          44,
          "Goal targets cloud scalability and zero-trust security across AWS or Azure"
        );
        addSignal(
          candidates,
          "backend-systems",
          34,
          "Goal includes hardening backend availability, API throughput, and reliability"
        );
        addSignal(
          candidates,
          "legacy-migration",
          12,
          "Supports breaking apart tightly coupled components limiting scalability"
        );
        break;

      case "modernize-legacy":
        addSignal(
          candidates,
          "legacy-migration",
          48,
          "Goal addresses modernizing an aging monolith or brittle legacy software"
        );
        addSignal(
          candidates,
          "cloud-infrastructure",
          24,
          "Supports migrating workloads cleanly onto modern cloud environments"
        );
        addSignal(
          candidates,
          "backend-systems",
          22,
          "Supports designing clean service boundaries during phased migration"
        );
        break;

      case "search-conversion":
        addSignal(
          candidates,
          "technical-seo",
          40,
          "Goal prioritizes organic search infrastructure and Core Web Vitals"
        );
        addSignal(
          candidates,
          "funnel-optimization",
          32,
          "Goal focuses on improving inquiry conversion across landing journeys"
        );
        addSignal(
          candidates,
          "crm-automation",
          18,
          "Supports nurturing captured traffic into qualified pipeline conversations"
        );
        addSignal(
          candidates,
          "performance-ads",
          14,
          "Supports paid acquisition when paired with conversion-ready landing pages"
        );
        break;

      case "unsure":
        break;
    }
  }

  // 2. Exploratory Pain Area (Step 2 fallback when user clicked "Not sure yet")
  if (adaptive.primaryPainArea) {
    switch (adaptive.primaryPainArea) {
      case "too-much-manual-work":
        addSignal(
          candidates,
          "llm-automation",
          34,
          "Exploratory pain highlights manual data entry and document bottlenecks"
        );
        addSignal(
          candidates,
          "autonomous-agents",
          24,
          "Supports automating multi-step team handoffs behind manual tasks"
        );
        break;
      case "customer-response-delays":
        addSignal(
          candidates,
          "autonomous-agents",
          34,
          "Exploratory pain highlights delayed lead replies and customer coordination"
        );
        addSignal(
          candidates,
          "ai-voice-agents",
          22,
          "Supports inbound phone triage if voice bottlenecks are involved"
        );
        break;
      case "software-scalability-limits":
        addSignal(
          candidates,
          "backend-systems",
          32,
          "Exploratory pain highlights fragile or slow software behavior"
        );
        addSignal(
          candidates,
          "cloud-infrastructure",
          28,
          "Supports stabilizing deployment reliability and cloud scaling"
        );
        addSignal(
          candidates,
          "legacy-migration",
          22,
          "Supports modernizing legacy bottlenecks incrementally"
        );
        break;
      case "industry-operations-tool":
        addSignal(
          candidates,
          "full-stack-dev",
          28,
          "Exploratory pain indicates a dedicated operational platform requirement"
        );
        addSignal(
          candidates,
          "tenantease",
          18,
          "Candidate off-the-shelf fit if operations involve properties & tenants"
        );
        addSignal(
          candidates,
          "revio",
          18,
          "Candidate off-the-shelf fit if operations involve multi-branch reviews"
        );
        break;
      case "not-sure":
        break;
    }
  }

  // 3. Industry & Maturity Modifiers
  if (input.industry === "real-estate-property") {
    addSignal(
      candidates,
      "tenantease",
      18,
      "Real estate & property industry aligns directly with TenantEase's domain focus"
    );
  } else if (input.industry === "hospitality-retail-multilocation") {
    addSignal(
      candidates,
      "revio",
      16,
      "Multi-location retail/hospitality aligns with Revio's branch-level review governance"
    );
  } else if (input.industry === "education-edtech") {
    addSignal(
      candidates,
      "cynbit-studio",
      18,
      "Education & EdTech domain aligns with Cynbit Studio's adaptive assessment engine"
    );
  }

  switch (input.maturity) {
    case "manual-spreadsheets":
      addSignal(
        candidates,
        "llm-automation",
        10,
        "Manual/spreadsheet workflows benefit immediately from structured extraction"
      );
      if (input.objectives.includes("property-operations")) {
        addSignal(
          candidates,
          "tenantease",
          12,
          "Designed to replace manual property spreadsheets with one centralized dashboard"
        );
      }
      break;
    case "growing-saas-stack":
      addSignal(
        candidates,
        "ai-stack-integration",
        14,
        "Active SaaS stack enables direct AI integration without rebuilding core tools"
      );
      addSignal(
        candidates,
        "crm-automation",
        8,
        "Existing CRM/software stack supports automated lifecycle orchestration"
      );
      break;
    case "legacy-system":
      addSignal(
        candidates,
        "legacy-migration",
        18,
        "Aging monolith maturity indicates phased modernization need"
      );
      addSignal(
        candidates,
        "cloud-infrastructure",
        10,
        "Legacy systems typically require modern cloud deployment posture"
      );
      addSignal(
        candidates,
        "backend-systems",
        10,
        "Stabilizing core APIs reduces disruption during legacy modernization"
      );
      break;
    case "idea-early":
      if (input.objectives.includes("build-platform")) {
        addSignal(
          candidates,
          "full-stack-dev",
          10,
          "Early-stage build benefits from cohesive end-to-end MVP architecture"
        );
      }
      break;
    case "not-sure":
      break;
  }

  // 4. Adaptive Step 2 Signals
  if (adaptive.inquiryChannels && adaptive.inquiryChannels.length > 0) {
    if (adaptive.inquiryChannels.includes("phone-voice")) {
      addSignal(
        candidates,
        "ai-voice-agents",
        22,
        "Selected phone/voice as an active customer inquiry channel"
      );
    }
    if (
      adaptive.inquiryChannels.some((c) =>
        ["web-chat", "email-forms", "whatsapp-crm"].includes(c)
      )
    ) {
      addSignal(
        candidates,
        "autonomous-agents",
        14,
        "Selected digital inquiry channels suited to autonomous triage and routing"
      );
      addSignal(
        candidates,
        "crm-automation",
        8,
        "Digital lead channels pair well with automated CRM follow-ups"
      );
    }
  }

  if (adaptive.repetitiveVolume === "high-repetitive") {
    addSignal(
      candidates,
      "autonomous-agents",
      12,
      "High repetitive request volume increases return from autonomous intake triage"
    );
  } else if (adaptive.repetitiveVolume === "human-handoff-critical") {
    addSignal(
      candidates,
      "autonomous-agents",
      10,
      "Escalation-sensitive workflows require deterministic human handoff guardrails"
    );
    assumptionsAndUnknowns.push(
      "Human escalation boundaries and fallback routing rules must be explicitly mapped during 02 Blueprint Phase."
    );
  }

  switch (adaptive.workflowBottleneck) {
    case "pdfs-invoices-forms":
      addSignal(
        candidates,
        "llm-automation",
        20,
        "Workflow bottleneck involves PDFs, invoices, and manual form re-entry"
      );
      break;
    case "internal-knowledge-search":
      addSignal(
        candidates,
        "llm-automation",
        16,
        "Internal knowledge retrieval fits structured LLM document indexing"
      );
      addSignal(
        candidates,
        "ai-stack-integration",
        12,
        "Embedding retrieval inside existing internal workspaces speeds adoption"
      );
      break;
    case "tool-to-tool-sync":
      addSignal(
        candidates,
        "ai-stack-integration",
        18,
        "Bottleneck centers on syncing data and intelligence across existing APIs"
      );
      addSignal(
        candidates,
        "backend-systems",
        10,
        "Reliable multi-tool sync requires resilient backend orchestration"
      );
      break;
    case "product-ai-feature":
      addSignal(
        candidates,
        "ai-stack-integration",
        20,
        "Directly embedding AI capabilities inside an existing SaaS product"
      );
      addSignal(
        candidates,
        "full-stack-dev",
        10,
        "Supports UX surfaces needed for in-product AI features"
      );
      break;
  }

  if (adaptive.existingWorkspaceTools === "spreadsheets-email") {
    addSignal(
      candidates,
      "llm-automation",
      10,
      "Email/spreadsheet inputs highlight quick wins from automated intake extraction"
    );
  } else if (
    adaptive.existingWorkspaceTools === "crm-erp-api" ||
    adaptive.existingWorkspaceTools === "custom-saas"
  ) {
    addSignal(
      candidates,
      "ai-stack-integration",
      12,
      "Existing APIs/SaaS stack supports clean AI capability integration"
    );
  }

  switch (adaptive.platformSurface) {
    case "web-portal":
    case "web-and-mobile":
      addSignal(
        candidates,
        "full-stack-dev",
        18,
        "Requested web or cross-platform web/mobile application delivery"
      );
      addSignal(
        candidates,
        "backend-systems",
        10,
        "New client portals require dependable backend APIs and auth boundaries"
      );
      break;
    case "api-backend-only":
      addSignal(
        candidates,
        "backend-systems",
        20,
        "Scope focuses primarily on core backend services and API reliability"
      );
      break;
    case "monolith-modernization":
      addSignal(
        candidates,
        "legacy-migration",
        20,
        "Explicitly targeting monolith decomposition and modernization"
      );
      addSignal(
        candidates,
        "backend-systems",
        10,
        "Modernizing monoliths requires clean service boundaries"
      );
      break;
  }

  switch (adaptive.infraState) {
    case "greenfield-aws-azure":
    case "existing-aws-azure":
    case "needs-security-hardening":
      addSignal(
        candidates,
        "cloud-infrastructure",
        18,
        "Cloud deployment, AWS/Azure scaling, or zero-trust posture is a direct requirement"
      );
      break;
    case "on-prem-or-legacy":
      addSignal(
        candidates,
        "legacy-migration",
        16,
        "On-prem or legacy hosting signals phased migration before cloud scaling"
      );
      addSignal(
        candidates,
        "cloud-infrastructure",
        14,
        "Requires target AWS or Azure cloud architecture"
      );
      break;
  }

  switch (adaptive.propertyScope) {
    case "multi-unit-rent-tracking":
    case "tenant-onboarding-audits":
      addSignal(
        candidates,
        "tenantease",
        20,
        "Directly matches TenantEase's unit tracking, tenant profiles, and rent reminder engine"
      );
      break;
    case "custom-property-portal":
      addSignal(
        candidates,
        "tenantease",
        10,
        "TenantEase covers core property & rent tracking before custom add-ons"
      );
      addSignal(
        candidates,
        "full-stack-dev",
        18,
        "Custom property portal extensions require full-stack web engineering"
      );
      break;
  }

  switch (adaptive.reputationScope) {
    case "multi-branch-sync":
    case "ai-response-and-crisis":
      addSignal(
        candidates,
        "revio",
        20,
        "Directly matches Revio's cross-platform sync, sentiment alerts, and branch hierarchy"
      );
      break;
    case "single-brand-feedback":
      addSignal(
        candidates,
        "revio",
        14,
        "Revio supports centralized review response and role-based governance"
      );
      addSignal(
        candidates,
        "crm-automation",
        8,
        "Feedback loops can also integrate with CRM customer journeys"
      );
      break;
  }

  switch (adaptive.learningScope) {
    case "adaptive-coding-assessments":
    case "employability-career-suite":
      addSignal(
        candidates,
        "cynbit-studio",
        20,
        "Directly matches Cynbit Studio's placement assessments, coding missions, and Skill Radar"
      );
      break;
    case "custom-edtech-build":
      addSignal(
        candidates,
        "cynbit-studio",
        10,
        "Cynbit Studio provides core skill evaluation patterns to evaluate before building custom"
      );
      addSignal(
        candidates,
        "full-stack-dev",
        18,
        "Bespoke EdTech experiences require custom full-stack engineering"
      );
      break;
  }

  switch (adaptive.growthFocus) {
    case "organic-technical-seo":
      addSignal(
        candidates,
        "technical-seo",
        20,
        "Focused on technical search architecture and organic ranking performance"
      );
      break;
    case "funnel-conversion-ux":
      addSignal(
        candidates,
        "funnel-optimization",
        20,
        "Focused on conversion flow optimization and reducing landing drop-off"
      );
      break;
    case "paid-acquisition-crm":
      addSignal(
        candidates,
        "performance-ads",
        18,
        "Focused on Google/Meta acquisition campaigns"
      );
      addSignal(
        candidates,
        "crm-automation",
        14,
        "Pairs acquisition campaigns with automated lead nurturing"
      );
      break;
  }

  // 5. Step 3 Scale & Priority Modifiers
  if (input.teamScale === "51-200" || input.teamScale === "200+") {
    if (candidates.get("backend-systems")!.rawScore > 0) {
      addSignal(
        candidates,
        "backend-systems",
        6,
        "Larger operational scale raises priority on resilient backend architecture"
      );
    }
    if (candidates.get("cloud-infrastructure")!.rawScore > 0) {
      addSignal(
        candidates,
        "cloud-infrastructure",
        6,
        "Multi-team scale benefits from hardened AWS/Azure deployment governance"
      );
    }
  }

  if (input.priority === "reliability-security") {
    if (candidates.get("backend-systems")!.rawScore > 0) {
      addSignal(
        candidates,
        "backend-systems",
        8,
        "Priority emphasizes uptime, access control, and reliability"
      );
    }
    if (candidates.get("cloud-infrastructure")!.rawScore > 0) {
      addSignal(
        candidates,
        "cloud-infrastructure",
        8,
        "Priority aligns with zero-trust cloud infrastructure practices"
      );
    }
  } else if (input.priority === "product-over-custom") {
    for (const productId of ["tenantease", "revio", "cynbit-studio"] as const) {
      if (candidates.get(productId)!.rawScore >= 18) {
        addSignal(
          candidates,
          productId,
          8,
          "Priority favors adopting a ready SaaS platform before custom development"
        );
      }
    }
  } else if (input.priority === "eliminate-manual-work") {
    if (candidates.get("llm-automation")!.rawScore > 0) {
      addSignal(
        candidates,
        "llm-automation",
        6,
        "Priority focuses on removing repetitive manual processing"
      );
    }
    if (candidates.get("autonomous-agents")!.rawScore > 0) {
      addSignal(
        candidates,
        "autonomous-agents",
        6,
        "Priority focuses on automating team coordination tasks"
      );
    }
  }

  // 6. Originating Context Preference (soft weight — never overrides strong contradictory goals)
  if (input.entryContext) {
    const ctx = input.entryContext;
    if (ctx.kind === "service" || ctx.kind === "product") {
      const target = candidates.get(ctx.id as CatalogId);
      if (target) {
        target.matchesContext = true;
        addSignal(
          candidates,
          target.id,
          10,
          `Arrived from "${ctx.label}" context (treated as an advisory preference)`
        );
      }
    } else if (ctx.kind === "track") {
      for (const service of CYNBIT_SERVICES) {
        if (service.track === ctx.id) {
          const target = candidates.get(service.id);
          if (target) {
            target.matchesContext = true;
            addSignal(
              candidates,
              service.id,
              6,
              `Arrived from "${ctx.label}" track preference`
            );
          }
        }
      }
    }
  }

  // Deterministic ranking and tie-breaking
  const scored = Array.from(candidates.values())
    .filter((item) => item.rawScore > 0)
    .sort((a, b) => {
      if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
      if (b.factors.length !== a.factors.length) {
        return b.factors.length - a.factors.length;
      }
      if (a.matchesContext !== b.matchesContext) {
        return a.matchesContext ? -1 : 1;
      }
      return a.catalogIndex - b.catalogIndex;
    });

  const toRecommendation = (
    candidate: CandidateAccumulator,
    tier: RecommendationItem["tier"]
  ): RecommendationItem => ({
    kind: candidate.kind,
    id: candidate.id,
    name: candidate.name,
    categoryLabel: candidate.categoryLabel,
    score: Math.min(100, candidate.rawScore),
    tier,
    reasoning: buildReasoning(candidate),
    matchedFactors: candidate.factors,
    suggestedScopeItems: candidate.scopeItems,
  });

  const topCandidate = scored[0] ?? null;

  if (
    input.entryContext &&
    (input.entryContext.kind === "service" ||
      input.entryContext.kind === "product") &&
    topCandidate &&
    topCandidate.id !== input.entryContext.id
  ) {
    assumptionsAndUnknowns.push(
      `You started from "${input.entryContext.label}", which was respected as a preference, while your chosen operational goals aligned more strongly with "${topCandidate.name}".`
    );
  }

  const isExploratory =
    concreteObjectives.length === 0 ||
    input.clarity === "early-idea" ||
    (topCandidate ? topCandidate.rawScore < 42 : true);

  const clarityAssessment: StructuredBlueprint["clarityAssessment"] =
    isExploratory
      ? "exploratory"
      : input.clarity === "clear-scope" && concreteObjectives.length > 0
        ? "clear"
        : "guided";

  const primaryRecommendation = topCandidate
    ? toRecommendation(
        topCandidate,
        clarityAssessment === "exploratory" ? "exploratory" : "primary"
      )
    : null;

  const complementaryRecommendations = scored
    .slice(1)
    .filter(
      (item) =>
        item.rawScore >= 24 ||
        (primaryRecommendation &&
          item.rawScore >= Math.floor(primaryRecommendation.score * 0.45))
    )
    .slice(0, 3)
    .map((item) => toRecommendation(item, "supporting"));

  const productMatches = scored
    .filter((item) => item.kind === "product" && item.rawScore >= 24)
    .map((item) =>
      toRecommendation(
        item,
        primaryRecommendation?.id === item.id ? "primary" : "supporting"
      )
    );

  // Add context-specific clarifying questions
  if (
    primaryRecommendation?.id === "llm-automation" ||
    complementaryRecommendations.some((r) => r.id === "llm-automation")
  ) {
    openQuestions.push(
      "What document formats, monthly volume, and accuracy/human-review checkpoints are required?"
    );
  }
  if (
    primaryRecommendation?.id === "legacy-migration" ||
    complementaryRecommendations.some((r) => r.id === "legacy-migration")
  ) {
    openQuestions.push(
      "Can the legacy system run in parallel during phased cutover, or are there hard downtime constraints?"
    );
  }
  if (
    primaryRecommendation?.id === "ai-voice-agents" ||
    complementaryRecommendations.some((r) => r.id === "ai-voice-agents")
  ) {
    openQuestions.push(
      "Which languages, telephony providers, and warm-transfer rules are needed for live callers?"
    );
  }
  if (productMatches.length > 0) {
    openQuestions.push(
      "Does an out-of-the-box deployment of the matched Cynbit SaaS product cover your workflows, or are custom integrations needed?"
    );
  }

  if (input.optionalBudgetNote?.trim()) {
    assumptionsAndUnknowns.push(
      "Budget context recorded as user-supplied guidance only; no Cynbit pricing or fixed quotations are generated by this prototype."
    );
  }
  if (input.timeline !== "exploratory" && input.timeline !== "flexible-unsure") {
    assumptionsAndUnknowns.push(
      `Timeline preference (${findOptionLabel(TIMELINE_OPTIONS, input.timeline)}) is a planning target pending engineering scoping.`
    );
  }

  const suggestedScopeSet = new Set<string>();
  if (primaryRecommendation) {
    for (const item of primaryRecommendation.suggestedScopeItems) {
      suggestedScopeSet.add(item);
    }
  }
  for (const comp of complementaryRecommendations.slice(0, 2)) {
    const firstScope = comp.suggestedScopeItems[0];
    if (firstScope) suggestedScopeSet.add(firstScope);
  }

  const objectiveLabels =
    concreteObjectives.length > 0
      ? concreteObjectives.map((id) => findOptionLabel(OBJECTIVE_OPTIONS, id))
      : ["Exploratory discovery guided by initial operational bottlenecks"];

  const businessObjectiveSummary = `${objectiveLabels.join("; ")} (Industry: ${industryDisplay}; Maturity: ${findOptionLabel(MATURITY_OPTIONS, input.maturity)}).`;

  const suggestedDeliveryPhases =
    clarityAssessment === "exploratory"
      ? [
          CYNBIT_DELIVERY_LIFECYCLE[0]!,
          CYNBIT_DELIVERY_LIFECYCLE[1]!,
          CYNBIT_DELIVERY_LIFECYCLE[2]!,
        ]
      : [...CYNBIT_DELIVERY_LIFECYCLE];

  const recommendedNextSteps = [
    "Review the primary and complementary recommendations and adjust any earlier answers if priorities shifted.",
    "Export this structured brief (.md or .json) so Cynbit architects can review requirements without back-and-forth intake emails.",
    "Optionally preview a simulated demonstration inquiry below (zero data transmitted to Cynbit).",
  ];

  return {
    status: "ready",
    generatedAtIso,
    prototypeDisclaimer: PROTOTYPE_DISCLAIMER,
    scoreExplanationNote: SCORE_EXPLANATION_NOTE,
    clarityAssessment,
    businessObjectiveSummary,
    primaryRecommendation,
    complementaryRecommendations,
    productMatches,
    suggestedScope: Array.from(suggestedScopeSet),
    capturedRequirements,
    assumptionsAndUnknowns:
      assumptionsAndUnknowns.length > 0
        ? assumptionsAndUnknowns
        : [
            "Recommendations are deterministic matches against Cynbit's public services and SaaS suite, subject to technical validation.",
          ],
    openQuestions: Array.from(new Set(openQuestions)).slice(0, 5),
    suggestedDeliveryPhases,
    recommendedNextSteps,
    architecture: projectSolutionArchitecture(
      input,
      primaryRecommendation,
      complementaryRecommendations,
      "ready"
    ),
    roadmap: generateImplementationRoadmap(
      input,
      primaryRecommendation,
      complementaryRecommendations,
      "ready"
    ),
    impactEstimatorRelevant: isAutomationEstimatorRelevant(
      input,
      primaryRecommendation,
      complementaryRecommendations
    ),
  };
}
