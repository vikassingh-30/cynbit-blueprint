import { describe, expect, it } from "vitest";
import { REVIEWER_TOUR_STEPS } from "@/components/ReviewerTour";
import { DEMO_SCENARIOS } from "@/data/catalog";
import { computeRequirementSummary } from "@/lib/blueprint/completeness";
import {
  DEFAULT_IMPACT_ESTIMATOR_INPUTS,
  calculateAutomationImpact,
  formatCapacityCurrency,
  isAutomationEstimatorRelevant,
} from "@/lib/blueprint/estimator";
import { runScenarioEvaluation } from "@/lib/evaluation/runner";
import { generateBlueprint } from "@/lib/recommendation/engine";
import type { DiscoveryInput } from "@/types/blueprint";

const FIXED_TIME = "2026-12-16T12:00:00.000Z";

describe("Phase 2.5 Blueprint Enhancements", () => {
  it("projects conditional conceptual architecture nodes based on actual requirements", () => {
    const manualDocs = DEMO_SCENARIOS.find(
      (s) => s.id === "document-automation"
    )!;
    const manualResult = generateBlueprint(manualDocs.input, FIXED_TIME);
    expect(manualResult.architecture.isReady).toBe(true);
    expect(
      manualResult.architecture.nodes.map((n) => n.id)
    ).toContain("human-review");

    const apiClearDocs: DiscoveryInput = {
      objectives: ["document-processing"],
      industry: "saas-technology",
      maturity: "growing-saas-stack",
      adaptive: {
        workflowBottleneck: "pdfs-invoices-forms",
        existingWorkspaceTools: "crm-erp-api",
      },
      teamScale: "51-200",
      timeline: "3-6-months",
      priority: "speed-to-pilot",
      clarity: "clear-scope",
    };
    const apiResult = generateBlueprint(apiClearDocs, FIXED_TIME);
    expect(apiResult.primaryRecommendation?.id).toBe("llm-automation");
    expect(apiResult.architecture.isReady).toBe(true);
    expect(apiResult.architecture.nodes.map((n) => n.id)).not.toContain(
      "human-review"
    );
    expect(
      apiResult.architecture.nodes[apiResult.architecture.nodes.length - 1]
        ?.title
    ).toContain("Existing SaaS / ERP API Write-Back");
  });

  it("withholds detailed conceptual architecture on insufficient-information results", () => {
    const sparse: DiscoveryInput = {
      objectives: ["unsure"],
      industry: "not-sure",
      maturity: "not-sure",
      adaptive: { primaryPainArea: "not-sure" },
      teamScale: "not-sure",
      timeline: "flexible-unsure",
      priority: "balanced-unsure",
      clarity: "early-idea",
    };

    const result = generateBlueprint(sparse, FIXED_TIME);
    expect(result.status).toBe("insufficient-information");
    expect(result.architecture.isReady).toBe(false);
    expect(result.architecture.nodes).toEqual([]);
    expect(result.roadmap.stages).toHaveLength(2);
  });

  it("customizes 5-stage implementation roadmap for SaaS adoption vs legacy modernization", () => {
    const property = DEMO_SCENARIOS.find((s) => s.id === "property-manager")!;
    const propBlueprint = generateBlueprint(property.input, FIXED_TIME);
    expect(propBlueprint.roadmap.stages).toHaveLength(5);
    expect(propBlueprint.roadmap.stages[2]?.title).toContain(
      "Product Configuration"
    );

    const legacy: DiscoveryInput = {
      objectives: ["modernize-legacy"],
      industry: "logistics-operations",
      maturity: "legacy-system",
      adaptive: {
        platformSurface: "monolith-modernization",
        infraState: "on-prem-or-legacy",
      },
      teamScale: "51-200",
      timeline: "3-6-months",
      priority: "reliability-security",
      clarity: "goal-known-need-options",
    };
    const legacyBlueprint = generateBlueprint(legacy, FIXED_TIME);
    expect(legacyBlueprint.roadmap.stages).toHaveLength(5);
    expect(
      legacyBlueprint.roadmap.stages[1]?.keyTasks.some((t) =>
        t.toLowerCase().includes("phased cutover")
      )
    ).toBe(true);
  });

  it("calculates automation capacity impact accurately, enforces bounds, and skips unrelated projects", () => {
    const valid = calculateAutomationImpact({
      employees: 5,
      hoursPerDay: 1.5,
      workingDaysPerMonth: 22,
      hourlyLaborCost: 25,
      assumedReductionPercent: 40,
    });
    expect(valid.valid).toBe(true);
    expect(valid.currentMonthlyHours).toBe(165);
    expect(valid.monthlyHoursRecovered).toBe(66);
    expect(valid.remainingMonthlyHours).toBe(99);
    expect(valid.annualHoursRecovered).toBe(792);
    expect(valid.monthlyCapacityValue).toBe(1650);
    expect(valid.annualCapacityValue).toBe(19800);

    expect(
      calculateAutomationImpact({
        employees: 0,
        hoursPerDay: 2,
        workingDaysPerMonth: 20,
        hourlyLaborCost: 20,
        assumedReductionPercent: 30,
      }).valid
    ).toBe(false);

    expect(
      calculateAutomationImpact({
        employees: 2,
        hoursPerDay: 18,
        workingDaysPerMonth: 20,
        hourlyLaborCost: 20,
        assumedReductionPercent: 30,
      }).valid
    ).toBe(false);

    expect(
      calculateAutomationImpact({
        employees: 2,
        hoursPerDay: 2,
        workingDaysPerMonth: 20,
        hourlyLaborCost: 20,
        assumedReductionPercent: 95,
      }).valid
    ).toBe(false);

    const seoInput: DiscoveryInput = {
      objectives: ["search-conversion"],
      industry: "saas-technology",
      maturity: "growing-saas-stack",
      adaptive: { growthFocus: "organic-technical-seo" },
      teamScale: "1-10",
      timeline: "1-2-months",
      priority: "speed-to-pilot",
      clarity: "goal-known-need-options",
    };
    const seoBlueprint = generateBlueprint(seoInput, FIXED_TIME);
    expect(
      isAutomationEstimatorRelevant(
        seoInput,
        seoBlueprint.primaryRecommendation
      )
    ).toBe(false);
  });

  it("distinguishes answered, explicitly unknown, and unanswered fields in live completeness summary", () => {
    const partial: DiscoveryInput = {
      objectives: ["document-processing"],
      industry: "not-sure",
      maturity: "manual-spreadsheets",
      adaptive: {
        workflowBottleneck: "pdfs-invoices-forms",
      },
      teamScale: "not-sure",
      timeline: "flexible-unsure",
      priority: "balanced-unsure",
      clarity: "goal-known-need-options",
    };

    const summary = computeRequirementSummary(partial);
    expect(summary.answeredCount).toBeGreaterThanOrEqual(4);
    expect(summary.explicitlyUnknownCount).toBeGreaterThanOrEqual(3);
    expect(summary.unansweredCount).toBeGreaterThanOrEqual(2);
    expect(summary.answeredCount + summary.explicitlyUnknownCount + summary.unansweredCount).toBe(
      summary.totalRelevantCount
    );
  });

  it("runs the 24-scenario recommendation evaluation benchmark with 100% explanation and boundary accuracy", () => {
    const report = runScenarioEvaluation();
    expect(report.totalScenarios).toBe(24);
    expect(report.insufficientHandlingRatePercent).toBe(100);
    expect(report.explanationCoveragePercent).toBe(100);
    expect(report.top3MatchRatePercent).toBeGreaterThanOrEqual(95);
    expect(report.top1MatchRatePercent).toBeGreaterThanOrEqual(90);
    expect(report.averageCompletenessPercent).toBeGreaterThan(
      report.baselineFormCompletenessPercent
    );
  });

  it("defaults estimator currency to INR, formats currency units explicitly, and avoids silent FX conversion", () => {
    expect(DEFAULT_IMPACT_ESTIMATOR_INPUTS.currency).toBe("INR");
    expect(DEFAULT_IMPACT_ESTIMATOR_INPUTS.hourlyLaborCost).toBe(500);

    const inrResult = calculateAutomationImpact({
      employees: 5,
      hoursPerDay: 1.5,
      workingDaysPerMonth: 22,
      hourlyLaborCost: 500,
      assumedReductionPercent: 45,
      currency: "INR",
    });
    expect(inrResult.valid).toBe(true);
    expect(inrResult.currency).toBe("INR");
    expect(inrResult.monthlyCapacityValue).toBe(37150);
    expect(formatCapacityCurrency(82500, "INR")).toBe("₹82,500 INR");
    expect(formatCapacityCurrency(1650, "USD")).toBe("$1,650 USD");

    const usdSameNumericRate = calculateAutomationImpact({
      employees: 5,
      hoursPerDay: 1.5,
      workingDaysPerMonth: 22,
      hourlyLaborCost: 500,
      assumedReductionPercent: 45,
      currency: "USD",
    });
    expect(usdSameNumericRate.currency).toBe("USD");
    expect(usdSameNumericRate.hourlyLaborCost).toBe(500);
    expect(usdSameNumericRate.monthlyCapacityValue).toBe(
      inrResult.monthlyCapacityValue
    );
  });

  it("defines 8 ordered guided reviewer tour steps grounded in real workflow stages", () => {
    expect(REVIEWER_TOUR_STEPS).toHaveLength(8);
    expect(REVIEWER_TOUR_STEPS.map((s) => s.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
    for (const step of REVIEWER_TOUR_STEPS) {
      expect(step.title.length).toBeGreaterThan(5);
      expect(step.description.length).toBeGreaterThan(15);
    }
  });
});
