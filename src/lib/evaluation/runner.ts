import {
  EVALUATION_SCENARIOS,
  type EvaluationScenario,
} from "@/data/evaluation-scenarios";
import { computeRequirementSummary } from "@/lib/blueprint/completeness";
import { generateBlueprint } from "@/lib/recommendation/engine";

export interface ScenarioEvaluationRow {
  id: string;
  title: string;
  category: EvaluationScenario["category"];
  expectedStatus: EvaluationScenario["expectedStatus"];
  actualStatus: "ready" | "insufficient-information";
  expectedTop1Ids: string[];
  actualTop1Id: string | null;
  actualTop3Ids: string[];
  top1Matched: boolean;
  top3Matched: boolean;
  statusMatched: boolean;
  hasExplainableFactors: boolean;
  completenessPercent: number;
}

export interface EvaluationSummaryReport {
  totalScenarios: number;
  readyScenarioCount: number;
  insufficientScenarioCount: number;
  top1MatchCount: number;
  top1MatchRatePercent: number;
  top3MatchCount: number;
  top3MatchRatePercent: number;
  insufficientHandlingCorrect: number;
  insufficientHandlingRatePercent: number;
  explanationCoveragePercent: number;
  averageCompletenessPercent: number;
  baselineFormCompletenessPercent: number;
  rows: ScenarioEvaluationRow[];
}

/**
 * Evaluates the deterministic engine against 24 fixed scenarios.
 * Fixed rubric note: baseline 5-field generic contact form captures name,
 * email, optional company, optional industry, and an unstructured message —
 * providing structured coverage for only ~1 of 7 scoping dimensions (~14%)
 * when industry is specified, whereas Cynbit Blueprint structures objectives,
 * industry, maturity, adaptive signals, scale, timeline, priority, and clarity.
 */
export function runScenarioEvaluation(): EvaluationSummaryReport {
  const fixedTime = "2026-12-16T12:00:00.000Z";
  const rows: ScenarioEvaluationRow[] = [];

  for (const scenario of EVALUATION_SCENARIOS) {
    const blueprint = generateBlueprint(scenario.input, fixedTime);
    const summary = computeRequirementSummary(scenario.input);

    const actualTop1Id = blueprint.primaryRecommendation?.id ?? null;
    const actualTop3Ids = [
      ...(blueprint.primaryRecommendation
        ? [blueprint.primaryRecommendation.id]
        : []),
      ...blueprint.complementaryRecommendations.map((r) => r.id),
    ].slice(0, 3);

    const statusMatched = blueprint.status === scenario.expectedStatus;
    const top1Matched =
      scenario.expectedStatus === "ready"
        ? actualTop1Id !== null &&
          (scenario.expectedTop1Ids as readonly string[]).includes(actualTop1Id)
        : statusMatched;
    const top3Matched =
      scenario.expectedStatus === "ready"
        ? actualTop3Ids.some((id) =>
            (scenario.expectedTop3Ids as readonly string[]).includes(id)
          )
        : statusMatched;

    const hasExplainableFactors =
      blueprint.status === "insufficient-information"
        ? blueprint.openQuestions.length >= 2
        : Boolean(
            blueprint.primaryRecommendation &&
              blueprint.primaryRecommendation.reasoning.length > 0 &&
              blueprint.primaryRecommendation.matchedFactors.length > 0
          );

    rows.push({
      id: scenario.id,
      title: scenario.title,
      category: scenario.category,
      expectedStatus: scenario.expectedStatus,
      actualStatus: blueprint.status,
      expectedTop1Ids: [...scenario.expectedTop1Ids],
      actualTop1Id,
      actualTop3Ids,
      top1Matched,
      top3Matched,
      statusMatched,
      hasExplainableFactors,
      completenessPercent: summary.completenessPercent,
    });
  }

  const readyRows = rows.filter((r) => r.expectedStatus === "ready");
  const insufficientRows = rows.filter(
    (r) => r.expectedStatus === "insufficient-information"
  );

  const top1MatchCount = readyRows.filter((r) => r.top1Matched).length;
  const top3MatchCount = readyRows.filter((r) => r.top3Matched).length;
  const insufficientHandlingCorrect = rows.filter(
    (r) => r.statusMatched
  ).length;
  const explainedCount = rows.filter((r) => r.hasExplainableFactors).length;
  const avgCompleteness = Math.round(
    rows.reduce((sum, r) => sum + r.completenessPercent, 0) / rows.length
  );

  return {
    totalScenarios: rows.length,
    readyScenarioCount: readyRows.length,
    insufficientScenarioCount: insufficientRows.length,
    top1MatchCount,
    top1MatchRatePercent: Math.round((top1MatchCount / readyRows.length) * 100),
    top3MatchCount,
    top3MatchRatePercent: Math.round((top3MatchCount / readyRows.length) * 100),
    insufficientHandlingCorrect,
    insufficientHandlingRatePercent: Math.round(
      (insufficientHandlingCorrect / rows.length) * 100
    ),
    explanationCoveragePercent: Math.round((explainedCount / rows.length) * 100),
    averageCompletenessPercent: avgCompleteness,
    // Fixed rubric: generic /contact captures 1 structured domain field (optional Industry)
    // out of 7 core blueprint scoping dimensions (objectives, industry, maturity, adaptive scope,
    // scale, timeline, priority) => 1/7 = 14%.
    baselineFormCompletenessPercent: 14,
    rows,
  };
}
