import { formatCapacityCurrency } from "@/lib/blueprint/estimator";
import type {
  ImpactEstimatorResult,
  RecommendationItem,
  StructuredBlueprint,
} from "@/types/blueprint";

/**
 * Neutralizes markdown control characters and line breaks inside user-supplied
 * values so exported .md briefs remain structurally intact and safe.
 */
export function sanitizeUserTextForMarkdown(raw: string): string {
  return raw
    .replace(/\r?\n+/g, " ")
    .replace(/([\\`*_{}[\]()#+\-!|>])/g, "\\$1")
    .trim();
}

function formatRecommendationSection(item: RecommendationItem): string {
  const lines = [
    `### ${item.name} (${item.kind === "product" ? "Cynbit SaaS Product" : "Cynbit Service"} — ${item.categoryLabel})`,
    `- **Match Tier:** ${item.tier}`,
    `- **Rule-Based Relevance Score:** ${item.score}/100`,
    `- **Explanation:** ${item.reasoning}`,
    "- **Matched Factors:**",
    ...item.matchedFactors.map((factor) => `  - ${factor}`),
  ];
  return lines.join("\n");
}

/**
 * Formats a StructuredBlueprint as clean, PII-free Markdown suitable for
 * technical discovery reviews, including conceptual architecture, roadmap, and
 * optional automation capacity estimate.
 */
export function formatBlueprintMarkdown(
  blueprint: StructuredBlueprint,
  impactEstimate?: ImpactEstimatorResult | null
): string {
  const sections: string[] = [
    "# Cynbit Blueprint — Project Discovery Brief",
    "",
    `> **Notice:** ${blueprint.prototypeDisclaimer}`,
    `> Generated: ${blueprint.generatedAtIso}`,
    `> Clarity Assessment: ${blueprint.clarityAssessment}`,
    `> Status: ${blueprint.status}`,
    "",
    "## 1. Business Objective Summary",
    sanitizeUserTextForMarkdown(blueprint.businessObjectiveSummary),
    "",
    "## 2. Recommendations",
    `_${blueprint.scoreExplanationNote}_`,
    "",
  ];

  if (blueprint.primaryRecommendation) {
    sections.push(formatRecommendationSection(blueprint.primaryRecommendation));
    sections.push("");
  } else {
    sections.push(
      "_Insufficient operational signal to prescribe a primary service or product yet. See Open Questions below._"
    );
    sections.push("");
  }

  if (blueprint.complementaryRecommendations.length > 0) {
    sections.push("### Complementary Offerings");
    for (const item of blueprint.complementaryRecommendations) {
      sections.push(
        `- **${item.name}** (${item.categoryLabel}, relevance ${item.score}/100): ${item.reasoning}`
      );
    }
    sections.push("");
  }

  sections.push("## 3. Proposed Conceptual Solution Architecture");
  sections.push(`_${blueprint.architecture.label}_`);
  sections.push(`- **Solution Family:** ${blueprint.architecture.solutionFamily}`);
  if (blueprint.architecture.isReady) {
    sections.push(`- **Flow:** ${blueprint.architecture.linearFlowSummary}`);
    for (const node of blueprint.architecture.nodes) {
      sections.push(
        `- **${node.stageLabel} — ${node.title}:** ${node.purpose} (Role: ${node.role})`
      );
    }
  } else if (blueprint.architecture.unavailableReason) {
    sections.push(`- ${blueprint.architecture.unavailableReason}`);
  }
  sections.push("");

  sections.push("## 4. Suggested Project Scope & Implementation Roadmap");
  for (const scopeItem of blueprint.suggestedScope) {
    sections.push(`- ${scopeItem}`);
  }
  sections.push("");
  sections.push(`_${blueprint.roadmap.disclaimer}_`);
  for (const stage of blueprint.roadmap.stages) {
    sections.push(
      `- **Stage ${stage.stageNumber}: ${stage.title}** — ${stage.focus}`
    );
  }
  sections.push("");

  if (blueprint.impactEstimatorRelevant && impactEstimate?.valid) {
    sections.push("## 5. Illustrative Automation Capacity Estimate (User Assumptions)");
    sections.push(`_${impactEstimate.disclaimer}_`);
    sections.push(
      `- **Current Monthly Manual Effort:** ${impactEstimate.currentMonthlyHours} hrs/month`
    );
    sections.push(
      `- **Assumed Workload Reduction:** ${impactEstimate.reductionPercent}%`
    );
    sections.push(
      `- **Potential Monthly Hours Recovered:** ${impactEstimate.monthlyHoursRecovered} hrs/month`
    );
    sections.push(
      `- **Potential Annual Hours Recovered:** ${impactEstimate.annualHoursRecovered} hrs/year`
    );
    sections.push(
      `- **Remaining Manual Effort:** ${impactEstimate.remainingMonthlyHours} hrs/month`
    );
    sections.push(
      `- **Illustrative Gross Capacity Value (${impactEstimate.currency}, at user-entered ${formatCapacityCurrency(impactEstimate.hourlyLaborCost, impactEstimate.currency)}/hr):** ${formatCapacityCurrency(impactEstimate.monthlyCapacityValue, impactEstimate.currency)}/month (${formatCapacityCurrency(impactEstimate.annualCapacityValue, impactEstimate.currency)}/year)`
    );
    sections.push("");
  }

  sections.push("## 6. Captured Requirements & Constraints");
  for (const req of blueprint.capturedRequirements) {
    sections.push(
      `- **${req.label}:** ${sanitizeUserTextForMarkdown(req.value)}`
    );
  }
  sections.push("");

  sections.push("## 7. Assumptions & Open Questions");
  for (const assumption of blueprint.assumptionsAndUnknowns) {
    sections.push(`- **Assumption:** ${sanitizeUserTextForMarkdown(assumption)}`);
  }
  for (const question of blueprint.openQuestions) {
    sections.push(`- **Question:** ${question}`);
  }
  sections.push("");

  sections.push("## 8. Suggested Cynbit Delivery Alignment & Next Steps");
  sections.push(
    `- **Delivery Lifecycle Alignment:** ${blueprint.suggestedDeliveryPhases.join(" -> ")}`
  );
  for (const step of blueprint.recommendedNextSteps) {
    sections.push(`- ${step}`);
  }
  sections.push("");

  return sections.join("\n");
}

/**
 * Formats a StructuredBlueprint as formatted JSON explicitly stripped of any
 * personal contact details.
 */
export function formatBlueprintJson(
  blueprint: StructuredBlueprint,
  impactEstimate?: ImpactEstimatorResult | null
): string {
  const safePayload = {
    schemaVersion: "1.1",
    exportedAtIso: blueprint.generatedAtIso,
    prototypeDisclaimer: blueprint.prototypeDisclaimer,
    piiIncluded: false,
    blueprint,
    ...(blueprint.impactEstimatorRelevant && impactEstimate?.valid
      ? { illustrativeCapacityEstimate: impactEstimate }
      : {}),
  };
  return JSON.stringify(safePayload, null, 2);
}
