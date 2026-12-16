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

    const trackConflict = parseBlueprintSearchParams({
      service: "autonomous-agents",
      track: "custom-it",
    });
    expect(trackConflict.entryContext?.id).toBe("autonomous-agents");
    expect(trackConflict.warnings[0]).toContain("conflicts");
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

  it("accepts valid discovery payloads on POST /api/blueprint/recommend and rejects invalid bounds", async () => {
    const validReq = new Request("http://localhost/api/blueprint/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        objectives: ["document-processing"],
        industry: "fintech-financial",
        maturity: "manual-spreadsheets",
        adaptive: { workflowBottleneck: "pdfs-invoices-forms" },
        teamScale: "11-50",
        timeline: "1-2-months",
        priority: "eliminate-manual-work",
        clarity: "goal-known-need-options",
      }),
    });
    const validRes = await postRecommend(validReq);
    const validJson = await validRes.json();
    expect(validRes.status).toBe(200);
    expect(validJson.blueprint.primaryRecommendation.id).toBe("llm-automation");

    const tooManyObjectivesReq = new Request(
      "http://localhost/api/blueprint/recommend",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          objectives: [
            "lead-automation",
            "document-processing",
            "voice-support",
            "embed-ai",
            "build-platform",
          ],
          industry: "saas-technology",
          maturity: "growing-saas-stack",
          adaptive: {},
          teamScale: "11-50",
          timeline: "1-2-months",
          priority: "speed-to-pilot",
          clarity: "goal-known-need-options",
        }),
      }
    );
    const tooManyRes = await postRecommend(tooManyObjectivesReq);
    const tooManyJson = await tooManyRes.json();
    expect(tooManyRes.status).toBe(400);
    expect(tooManyJson.fieldErrors.objectives).toBeDefined();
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

  it("rejects invalid demo inquiries and enforces non-transmission flags in both quick and guided modes", async () => {
    const malformedReq = new Request(
      "http://localhost/api/blueprint/demo-inquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "not-json",
      }
    );
    const malformedRes = await postDemoInquiry(malformedReq);
    expect(malformedRes.status).toBe(400);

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

    const validGuidedReq = new Request(
      "http://localhost/api/blueprint/demo-inquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "guided-discovery",
          fullName: "Jordan Lee (Demo)",
          email: "jordan.demo@example.com",
          selectedRecommendations: ["Revio", "AI Stack Integration"],
          blueprintSummary: "Multi-location sentiment sync",
        }),
      }
    );
    const validGuidedRes = await postDemoInquiry(validGuidedReq);
    const validGuidedJson = await validGuidedRes.json();
    expect(validGuidedRes.status).toBe(200);
    expect(validGuidedJson.receipt.mode).toBe("guided-discovery");
    expect(validGuidedJson.receipt.transmittedToCynbit).toBe(false);
    expect(validGuidedJson.receipt.storedInDatabase).toBe(false);
  });

  it("rejects oversized request bodies exceeding 32 KB with HTTP 413 on recommend and demo-inquiry endpoints", async () => {
    const oversizedPayload = JSON.stringify({
      padding: "x".repeat(34_000),
    });

    const recommendOversizedReq = new Request(
      "http://localhost/api/blueprint/recommend",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: oversizedPayload,
      }
    );
    const recommendOversizedRes = await postRecommend(recommendOversizedReq);
    expect(recommendOversizedRes.status).toBe(413);

    const inquiryOversizedReq = new Request(
      "http://localhost/api/blueprint/demo-inquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: oversizedPayload,
      }
    );
    const inquiryOversizedRes = await postDemoInquiry(inquiryOversizedReq);
    expect(inquiryOversizedRes.status).toBe(413);
  });
});
