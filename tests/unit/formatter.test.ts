import { describe, expect, it } from "vitest";
import { calculateAutomationImpact } from "@/lib/blueprint/estimator";
import {
  formatBlueprintJson,
  formatBlueprintMarkdown,
  sanitizeUserTextForMarkdown,
} from "@/lib/blueprint/formatter";
import { generateBlueprint } from "@/lib/recommendation/engine";

describe("Blueprint Formatter & Exports", () => {
  it("generates structured Markdown and JSON exports including architecture, roadmap, and optional estimate without PII", () => {
    const blueprint = generateBlueprint(
      {
        objectives: ["document-processing"],
        industry: "other",
        industryOther: "# Injected Heading\n[bad](http://evil.example)",
        maturity: "manual-spreadsheets",
        adaptive: {
          workflowBottleneck: "pdfs-invoices-forms",
        },
        teamScale: "11-50",
        timeline: "1-2-months",
        priority: "eliminate-manual-work",
        clarity: "goal-known-need-options",
        projectNotes: "Need invoice OCR & ERP sync",
      },
      "2026-12-16T10:00:00.000Z"
    );

    const estimate = calculateAutomationImpact({
      employees: 4,
      hoursPerDay: 2,
      workingDaysPerMonth: 20,
      hourlyLaborCost: 20,
      assumedReductionPercent: 50,
    });

    const md = formatBlueprintMarkdown(blueprint, estimate);
    expect(md).toContain("# Cynbit Blueprint — Project Discovery Brief");
    expect(md).toContain("LLM Automation");
    expect(md).toContain("## 3. Proposed Conceptual Solution Architecture");
    expect(md).toContain("## 4. Suggested Project Scope & Implementation Roadmap");
    expect(md).toContain(
      "## 5. Illustrative Automation Capacity Estimate (User Assumptions)"
    );
    expect(md).toContain("80 hrs/month");
    expect(md).toContain("\\# Injected Heading");
    expect(md).not.toContain("fullName");
    expect(md).not.toContain("@example.com");

    const jsonText = formatBlueprintJson(blueprint, estimate);
    const parsed = JSON.parse(jsonText);
    expect(parsed.piiIncluded).toBe(false);
    expect(parsed.blueprint.primaryRecommendation.id).toBe("llm-automation");
    expect(parsed.blueprint.architecture.isReady).toBe(true);
    expect(parsed.blueprint.roadmap.stages).toHaveLength(5);
    expect(parsed.illustrativeCapacityEstimate.monthlyHoursRecovered).toBe(80);
  });

  it("handles insufficient-information blueprints cleanly in both Markdown and JSON", () => {
    const sparse = generateBlueprint(
      {
        objectives: ["unsure"],
        industry: "not-sure",
        maturity: "not-sure",
        adaptive: { primaryPainArea: "not-sure" },
        teamScale: "not-sure",
        timeline: "flexible-unsure",
        priority: "balanced-unsure",
        clarity: "early-idea",
      },
      "2026-12-16T10:00:00.000Z"
    );

    const md = formatBlueprintMarkdown(sparse);
    expect(md).toContain("Insufficient operational signal");
    expect(md).toContain("Status: insufficient-information");

    const parsed = JSON.parse(formatBlueprintJson(sparse));
    expect(parsed.blueprint.status).toBe("insufficient-information");
    expect(parsed.blueprint.primaryRecommendation).toBeNull();
    expect(parsed.blueprint.architecture.isReady).toBe(false);
  });

  it("sanitizes newlines and markdown syntax cleanly", () => {
    expect(sanitizeUserTextForMarkdown("Line 1\n## Header\r\n*bold*")).toBe(
      "Line 1 \\#\\# Header \\*bold\\*"
    );
  });
});
