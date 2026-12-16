import {
  CLARITY_OPTIONS,
  GROWTH_FOCUS_OPTIONS,
  INDUSTRY_OPTIONS,
  INFRA_STATE_OPTIONS,
  INQUIRY_CHANNEL_OPTIONS,
  LEARNING_SCOPE_OPTIONS,
  MATURITY_OPTIONS,
  OBJECTIVE_OPTIONS,
  PLATFORM_SURFACE_OPTIONS,
  PRIMARY_PAIN_AREA_OPTIONS,
  PRIORITY_OPTIONS,
  PROPERTY_SCOPE_OPTIONS,
  REPETITIVE_VOLUME_OPTIONS,
  REPUTATION_SCOPE_OPTIONS,
  TEAM_SCALE_OPTIONS,
  TIMELINE_OPTIONS,
  WORKFLOW_BOTTLENECK_OPTIONS,
  WORKSPACE_TOOL_OPTIONS,
} from "@/data/catalog";
import {
  getActiveAdaptiveGroups,
  pruneAdaptiveSignals,
} from "@/lib/validation/blueprint";
import type {
  DiscoveryInput,
  RequirementCompletenessSummary,
  RequirementFieldStatus,
  RequirementSummaryItem,
} from "@/types/blueprint";

function findLabel<T extends string>(
  options: readonly { id: T; label: string }[],
  id: T | undefined
): string | undefined {
  if (!id) return undefined;
  return options.find((o) => o.id === id)?.label ?? id;
}

function classifySingle<T extends string>(
  value: T | undefined,
  unknownValues: readonly string[]
): RequirementFieldStatus {
  if (value === undefined) return "unanswered";
  if (unknownValues.includes(value)) return "unknown";
  return "answered";
}

/**
 * Evaluates live discovery completeness from relevant active fields only.
 * Explicitly separates answered, explicitly unknown, and unanswered fields.
 */
export function computeRequirementSummary(
  input: DiscoveryInput
): RequirementCompletenessSummary {
  const activeGroups = getActiveAdaptiveGroups({
    objectives: input.objectives,
    industry: input.industry,
    maturity: input.maturity,
    entryContext: input.entryContext,
  });
  const adaptive = pruneAdaptiveSignals(input.adaptive, activeGroups);

  const items: RequirementSummaryItem[] = [];

  // 1. Objectives
  const concreteObjectives = input.objectives.filter((o) => o !== "unsure");
  const objectiveStatus: RequirementFieldStatus =
    concreteObjectives.length > 0 ? "answered" : "unknown";
  items.push({
    id: "objectives",
    label: "Business Objectives",
    value: input.objectives
      .map((id) => findLabel(OBJECTIVE_OPTIONS, id) ?? id)
      .join(", "),
    status: objectiveStatus,
    editStep: 1,
  });

  // 2. Industry
  const industryLabel =
    input.industry === "other" && input.industryOther?.trim()
      ? `Other (${input.industryOther.trim()})`
      : (findLabel(INDUSTRY_OPTIONS, input.industry) ?? input.industry);
  items.push({
    id: "industry",
    label: "Industry / Domain",
    value: industryLabel,
    status: classifySingle(input.industry, ["not-sure"]),
    editStep: 1,
  });

  // 3. Maturity
  items.push({
    id: "maturity",
    label: "Starting Maturity",
    value: findLabel(MATURITY_OPTIONS, input.maturity) ?? input.maturity,
    status: classifySingle(input.maturity, ["not-sure"]),
    editStep: 1,
  });

  // 4. Active Step 2 Adaptive Fields
  if (activeGroups.includes("support-leads")) {
    const channels = adaptive.inquiryChannels ?? [];
    const channelStatus: RequirementFieldStatus =
      channels.length === 0
        ? "unanswered"
        : channels.every((c) => c === "not-sure")
          ? "unknown"
          : "answered";
    items.push({
      id: "inquiryChannels",
      label: "Inquiry Channels",
      value:
        channels.length > 0
          ? channels
              .map((c) => findLabel(INQUIRY_CHANNEL_OPTIONS, c) ?? c)
              .join(", ")
          : "Not selected yet",
      status: channelStatus,
      editStep: 2,
    });

    items.push({
      id: "repetitiveVolume",
      label: "Handoff & Volume",
      value:
        findLabel(REPETITIVE_VOLUME_OPTIONS, adaptive.repetitiveVolume) ??
        "Not selected yet",
      status: classifySingle(adaptive.repetitiveVolume, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("documents-ai")) {
    items.push({
      id: "workflowBottleneck",
      label: "Workflow Bottleneck",
      value:
        findLabel(WORKFLOW_BOTTLENECK_OPTIONS, adaptive.workflowBottleneck) ??
        "Not selected yet",
      status: classifySingle(adaptive.workflowBottleneck, ["not-sure"]),
      editStep: 2,
    });
    items.push({
      id: "existingWorkspaceTools",
      label: "Current Workspace Tools",
      value:
        findLabel(WORKSPACE_TOOL_OPTIONS, adaptive.existingWorkspaceTools) ??
        "Not selected yet",
      status: classifySingle(adaptive.existingWorkspaceTools, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("platform-cloud")) {
    items.push({
      id: "platformSurface",
      label: "Software Surface",
      value:
        findLabel(PLATFORM_SURFACE_OPTIONS, adaptive.platformSurface) ??
        "Not selected yet",
      status: classifySingle(adaptive.platformSurface, ["not-sure"]),
      editStep: 2,
    });
    items.push({
      id: "infraState",
      label: "Infrastructure Posture",
      value:
        findLabel(INFRA_STATE_OPTIONS, adaptive.infraState) ??
        "Not selected yet",
      status: classifySingle(adaptive.infraState, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("property")) {
    items.push({
      id: "propertyScope",
      label: "Property Workflow Focus",
      value:
        findLabel(PROPERTY_SCOPE_OPTIONS, adaptive.propertyScope) ??
        "Not selected yet",
      status: classifySingle(adaptive.propertyScope, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("reputation")) {
    items.push({
      id: "reputationScope",
      label: "Review Operations",
      value:
        findLabel(REPUTATION_SCOPE_OPTIONS, adaptive.reputationScope) ??
        "Not selected yet",
      status: classifySingle(adaptive.reputationScope, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("learning")) {
    items.push({
      id: "learningScope",
      label: "Learning & Evaluation Scope",
      value:
        findLabel(LEARNING_SCOPE_OPTIONS, adaptive.learningScope) ??
        "Not selected yet",
      status: classifySingle(adaptive.learningScope, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("growth")) {
    items.push({
      id: "growthFocus",
      label: "Growth Lever",
      value:
        findLabel(GROWTH_FOCUS_OPTIONS, adaptive.growthFocus) ??
        "Not selected yet",
      status: classifySingle(adaptive.growthFocus, ["not-sure"]),
      editStep: 2,
    });
  }

  if (activeGroups.includes("exploratory")) {
    items.push({
      id: "primaryPainArea",
      label: "Closest Pain Area",
      value:
        findLabel(PRIMARY_PAIN_AREA_OPTIONS, adaptive.primaryPainArea) ??
        "Not selected yet",
      status: classifySingle(adaptive.primaryPainArea, ["not-sure"]),
      editStep: 2,
    });
  }

  // 5. Step 3 Core Constraints
  items.push({
    id: "teamScale",
    label: "Operational Scale",
    value: findLabel(TEAM_SCALE_OPTIONS, input.teamScale) ?? input.teamScale,
    status: classifySingle(input.teamScale, ["not-sure"]),
    editStep: 3,
  });

  items.push({
    id: "timeline",
    label: "Timeline Target",
    value: findLabel(TIMELINE_OPTIONS, input.timeline) ?? input.timeline,
    status: classifySingle(input.timeline, ["flexible-unsure", "exploratory"]),
    editStep: 3,
  });

  items.push({
    id: "priority",
    label: "Project Priority",
    value: findLabel(PRIORITY_OPTIONS, input.priority) ?? input.priority,
    status: classifySingle(input.priority, ["balanced-unsure"]),
    editStep: 3,
  });

  items.push({
    id: "clarity",
    label: "Requirement Clarity",
    value: findLabel(CLARITY_OPTIONS, input.clarity) ?? input.clarity,
    status: "answered",
    editStep: 3,
  });

  items.push({
    id: "currentTech",
    label: "Current Tech / Tools",
    value: input.currentTech?.trim() || "Not specified",
    status: input.currentTech?.trim() ? "answered" : "unanswered",
    editStep: 3,
  });

  const answeredCount = items.filter((i) => i.status === "answered").length;
  const explicitlyUnknownCount = items.filter(
    (i) => i.status === "unknown"
  ).length;
  const unansweredCount = items.filter((i) => i.status === "unanswered").length;
  const totalRelevantCount = items.length;

  const completenessPercent =
    totalRelevantCount > 0
      ? Math.round((answeredCount / totalRelevantCount) * 100)
      : 0;

  const completenessLabel =
    completenessPercent >= 75
      ? "Detailed scoping context"
      : completenessPercent >= 45
        ? "Moderate scoping context"
        : "Early exploratory context";

  const missingOrUnknownHighlights = items
    .filter((i) => i.status !== "answered")
    .map((i) =>
      i.status === "unknown"
        ? `${i.label} (marked unknown / exploratory)`
        : `${i.label} (unanswered)`
    );

  return {
    answeredCount,
    explicitlyUnknownCount,
    unansweredCount,
    totalRelevantCount,
    completenessPercent,
    completenessLabel,
    disclaimer:
      "Measures scoping field completeness only — not recommendation accuracy or project success probability.",
    items,
    missingOrUnknownHighlights,
  };
}
