import { describe, expect, it } from "vitest";
import { CYNBIT_PRODUCTS, CYNBIT_SERVICES } from "@/data/catalog";
import { GET as getHealth } from "@/app/api/health/route";

describe("Foundation Catalog & Health Endpoint", () => {
  it("contains all 8 core verified AI & software/cloud services plus 4 growth services", () => {
    const ids = CYNBIT_SERVICES.map((item) => item.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "autonomous-agents",
        "llm-automation",
        "ai-voice-agents",
        "ai-stack-integration",
        "full-stack-dev",
        "backend-systems",
        "cloud-infrastructure",
        "legacy-migration",
        "technical-seo",
        "crm-automation",
        "funnel-optimization",
        "performance-ads",
      ])
    );
    expect(CYNBIT_SERVICES).toHaveLength(12);
  });

  it("contains Cynbit Studio, TenantEase, and Revio in the product catalog", () => {
    const productIds = CYNBIT_PRODUCTS.map((item) => item.id);
    expect(productIds).toEqual(["cynbit-studio", "tenantease", "revio"]);
  });

  it("contains no invented pricing, currency amounts, or SLA guarantees in catalog text", () => {
    const combinedStrings = [
      ...CYNBIT_SERVICES.flatMap((s) => [s.name, s.summary, ...s.idealFor]),
      ...CYNBIT_PRODUCTS.flatMap((p) => [
        p.name,
        p.tagline,
        p.summary,
        ...p.keyCapabilities,
      ]),
    ];

    for (const text of combinedStrings) {
      expect(text).not.toMatch(/[$₹€£]/);
      expect(text.toLowerCase()).not.toContain("guaranteed");
      expect(text.toLowerCase()).not.toContain("/month");
    }
  });

  it("returns prototype health status from GET /api/health", async () => {
    const response = await getHealth();
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload).toEqual({
      status: "ok",
      prototype: true,
      officialService: false,
      phase: "phase-1-mvp",
      catalog: {
        services: 12,
        products: 3,
      },
    });
  });
});
