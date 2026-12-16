import { describe, expect, it } from "vitest";
import {
  formatBlueprintJson,
  formatBlueprintMarkdown,
  sanitizeUserTextForMarkdown,
} from "@/lib/blueprint/formatter";
import { generateBlueprint } from "@/lib/recommendation/engine";

describe("Blueprint Formatter & Exports", () => {
  it("generates structured Markdown and JSON exports without personal contact fields", () => {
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

    const md = formatBlueprintMarkdown(blueprint);
    expect(md).toContain("# Cynbit Blueprint — Project Discovery Brief");
    expect(md).toContain("LLM Automation");
    expect(md).toContain("Captured Requirements & Constraints");
    expect(md).toContain("Assumptions & Open Questions");
    // Ensure user-entered markdown characters were neutralized
    expect(md).toContain("\\# Injected Heading");
    expect(md).not.toContain("fullName");
    expect(md).not.toContain("@example.com");

    const jsonText = formatBlueprintJson(blueprint);
    const parsed = JSON.parse(jsonText);
    expect(parsed.piiIncluded).toBe(false);
    expect(parsed.blueprint.primaryRecommendation.id).toBe("llm-automation");
  });

  it("sanitizes newlines and markdown syntax cleanly", () => {
    expect(sanitizeUserTextForMarkdown("Line 1\n## Header\r\n*bold*")).toBe(
      "Line 1 \\#\\# Header \\*bold\\*"
    );
  });
});
