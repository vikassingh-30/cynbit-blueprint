import { describe, expect, it } from "vitest";
import { POST as postRecommend } from "@/app/api/blueprint/recommend/route";
import { POST as postDemoInquiry } from "@/app/api/blueprint/demo-inquiry/route";
import {
  getActiveAdaptiveGroups,
  parseBlueprintSearchParams,
  pruneAdaptiveSignals,
} from "@/lib/validation/blueprint";

describe("Validation, URL Context Parsing & API Routes", () => {
  it("parses valid service/product parameters and handles unknown or conflicting params gracefully", () => {
    const valid = parseBlueprintSearchParams({ service: "autonomous-agents" });
    expect(valid.entryContext).toEqual({
      kind: "service",
      id: "autonomous-agents",
      label: "Autonomous Agents",
    });
    expect(valid.warnings).toEqual([]);

    const unknown = parseBlueprintSearchParams({
      service: "does-not-exist",
      mode: "invalid-mode",
    });
    expect(unknown.entryContext).toBeUndefined();
    expect(unknown.mode).toBe("guided");
    expect(unknown.warnings).toHaveLength(2);

    const conflicting = parseBlueprintSearchParams({
      service: "autonomous-agents",
      product: "revio",
    });
    expect(conflicting.entryContext?.id).toBe("autonomous-agents");
    expect(conflicting.warnings[0]).toContain("prioritizing");
  });

  it("prunes incompatible adaptive Step 2 fields when goals change", () => {
    const groups = getActiveAdaptiveGroups({
      objectives: ["property-operations"],
      industry: "real-estate-property",
      maturity: "manual-spreadsheets",
    });
    const pruned = pruneAdaptiveSignals(
      {
        propertyScope: "multi-unit-rent-tracking",
        workflowBottleneck: "pdfs-invoices-forms",
        reputationScope: "multi-branch-sync",
      },
      groups
    );

    expect(pruned.propertyScope).toBe("multi-unit-rent-tracking");
    expect(pruned.workflowBottleneck).toBeUndefined();
    expect(pruned.reputationScope).toBeUndefined();
  });

  it("rejects malformed JSON and invalid service/product IDs on POST /api/blueprint/recommend", async () => {
    const malformedReq = new Request("http://localhost/api/blueprint/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad-json",
    });
    const malformedRes = await postRecommend(malformedReq);
    expect(malformedRes.status).toBe(400);

    const invalidIdReq = new Request("http://localhost/api/blueprint/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entryContext: {
          kind: "product",
          id: "nonexistent-product",
          label: "Invalid",
        },
        objectives: ["lead-automation"],
        industry: "saas-technology",
        maturity: "growing-saas-stack",
        adaptive: {},
        teamScale: "11-50",
        timeline: "1-2-months",
        priority: "speed-to-pilot",
        clarity: "goal-known-need-options",
      }),
    });
    const invalidIdRes = await postRecommend(invalidIdReq);
    const invalidIdJson = await invalidIdRes.json();
    expect(invalidIdRes.status).toBe(400);
    expect(invalidIdJson.fieldErrors["entryContext.id"]).toBeDefined();
  });

  it("rejects invalid demo inquiries and enforces non-transmission flags on valid ones", async () => {
    const badQuickReq = new Request(
      "http://localhost/api/blueprint/demo-inquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quick-inquiry",
          fullName: "A",
          email: "not-an-email",
          message: "short",
        }),
      }
    );
    const badQuickRes = await postDemoInquiry(badQuickReq);
    const badQuickJson = await badQuickRes.json();
    expect(badQuickRes.status).toBe(400);
    expect(badQuickJson.fieldErrors.fullName).toBeDefined();
    expect(badQuickJson.fieldErrors.email).toBeDefined();
    expect(badQuickJson.fieldErrors.message).toBeDefined();

    const validQuickReq = new Request(
      "http://localhost/api/blueprint/demo-inquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quick-inquiry",
          fullName: "Alex Rivera (Demo)",
          email: "alex.demo@example.com",
          company: "Sample Properties",
          message: "Evaluating TenantEase for 35 residential units.",
          entryContext: {
            kind: "product",
            id: "tenantease",
            label: "TenantEase",
          },
          selectedRecommendations: ["TenantEase"],
        }),
      }
    );

    const validQuickRes = await postDemoInquiry(validQuickReq);
    const validQuickJson = await validQuickRes.json();

    expect(validQuickRes.status).toBe(200);
    expect(validQuickJson.receipt.demoMode).toBe(true);
    expect(validQuickJson.receipt.transmittedToCynbit).toBe(false);
    expect(validQuickJson.receipt.storedInDatabase).toBe(false);
    expect(validQuickJson.receipt.payloadSummary.originatingContext).toContain(
      "TenantEase"
    );
  });
});
