import { describe, expect, it } from "vitest";
import { DEMO_SCENARIOS } from "@/data/catalog";
import { generateBlueprint } from "@/lib/recommendation/engine";
import type { DiscoveryInput } from "@/types/blueprint";

const FIXED_TIME = "2026-12-16T10:00:00.000Z";

describe("Deterministic Recommendation Engine", () => {
  it("recommends TenantEase for property management & manual rent tracking", () => {
    const scenario = DEMO_SCENARIOS.find((s) => s.id === "property-manager")!;
    const result = generateBlueprint(scenario.input, FIXED_TIME);

    expect(result.status).toBe("ready");
    expect(result.primaryRecommendation?.id).toBe("tenantease");
    expect(result.primaryRecommendation?.kind).toBe("product");
    expect(result.primaryRecommendation?.matchedFactors.length).toBeGreaterThan(
      0
    );
  });

  it("recommends Revio for multi-location reputation and review management", () => {
    const scenario = DEMO_SCENARIOS.find(
      (s) => s.id === "multi-location-reviews"
    )!;
    const result = generateBlueprint(scenario.input, FIXED_TIME);

    expect(result.status).toBe("ready");
    expect(result.primaryRecommendation?.id).toBe("revio");
    expect(result.primaryRecommendation?.kind).toBe("product");
  });

  it("recommends LLM Automation for manual document processing workflows", () => {
    const scenario = DEMO_SCENARIOS.find((s) => s.id === "document-automation")!;
    const result = generateBlueprint(scenario.input, FIXED_TIME);

    expect(result.status).toBe("ready");
    expect(result.primaryRecommendation?.id).toBe("llm-automation");
    expect(result.primaryRecommendation?.kind).toBe("service");
  });

  it("recommends Full-Stack Development and Cloud Infrastructure for software and cloud needs", () => {
    const webAppInput: DiscoveryInput = {
      objectives: ["build-platform"],
      industry: "saas-technology",
      maturity: "idea-early",
      adaptive: {
        platformSurface: "web-and-mobile",
        infraState: "greenfield-aws-azure",
      },
      teamScale: "11-50",
      timeline: "3-6-months",
      priority: "speed-to-pilot",
      clarity: "clear-scope",
    };

    const webResult = generateBlueprint(webAppInput, FIXED_TIME);
    expect(webResult.primaryRecommendation?.id).toBe("full-stack-dev");
    expect(
      webResult.complementaryRecommendations.map((r) => r.id)
    ).toContain("cloud-infrastructure");

    const cloudInput: DiscoveryInput = {
      objectives: ["scale-cloud"],
      industry: "fintech-financial",
      maturity: "growing-saas-stack",
      adaptive: {
        infraState: "needs-security-hardening",
      },
      teamScale: "200+",
      timeline: "3-6-months",
      priority: "reliability-security",
      clarity: "clear-scope",
    };

    const cloudResult = generateBlueprint(cloudInput, FIXED_TIME);
    expect(cloudResult.primaryRecommendation?.id).toBe("cloud-infrastructure");
    expect(
      cloudResult.complementaryRecommendations.map((r) => r.id)
    ).toContain("backend-systems");
  });

  it("returns insufficient-information instead of forcing a match when signal is too sparse", () => {
    const sparseInput: DiscoveryInput = {
      objectives: ["unsure"],
      industry: "not-sure",
      maturity: "not-sure",
      adaptive: {
        primaryPainArea: "not-sure",
      },
      teamScale: "not-sure",
      timeline: "flexible-unsure",
      priority: "balanced-unsure",
      clarity: "early-idea",
    };

    const result = generateBlueprint(sparseInput, FIXED_TIME);
    expect(result.status).toBe("insufficient-information");
    expect(result.primaryRecommendation).toBeNull();
    expect(result.openQuestions.length).toBeGreaterThanOrEqual(3);
  });

  it("treats originating context as a preference rather than overriding strong contradictory goals", () => {
    const contradictedContextInput: DiscoveryInput = {
      entryContext: {
        kind: "service",
        id: "cloud-infrastructure",
        label: "Cloud Infrastructure",
      },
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
    };

    const result = generateBlueprint(contradictedContextInput, FIXED_TIME);
    expect(result.primaryRecommendation?.id).toBe("tenantease");
    expect(
      result.assumptionsAndUnknowns.some((note) =>
        note.includes("Cloud Infrastructure")
      )
    ).toBe(true);
  });

  it("handles ambiguous unsure + concrete objectives cleanly and produces deterministic output", () => {
    const mixedInput: DiscoveryInput = {
      objectives: ["unsure", "modernize-legacy"],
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

    const first = generateBlueprint(mixedInput, FIXED_TIME);
    const second = generateBlueprint(mixedInput, FIXED_TIME);

    expect(first).toEqual(second);
    expect(first.primaryRecommendation?.id).toBe("legacy-migration");
    expect(
      first.assumptionsAndUnknowns.some((note) =>
        note.includes("Not sure yet")
      )
    ).toBe(true);
  });
});
