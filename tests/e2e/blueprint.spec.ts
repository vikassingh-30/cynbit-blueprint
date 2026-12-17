import fs from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Cynbit Blueprint — End-to-End Journeys & Phase 2.5 Features", () => {
  test("completes full Guided Discovery with live summary, architecture nodes, roadmap, estimator, print view, exports, and demo receipt", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Turn vague inquiries into structured solution blueprints/i,
      })
    ).toBeVisible();

    // Verify Live Blueprint Summary updates on Step 1
    await page
      .getByText("Eliminate manual document & data entry work")
      .click();
    await page
      .getByLabel("Industry or domain")
      .selectOption("fintech-financial");
    await page.getByText("Manual workflows & spreadsheets").click();
    await page
      .getByRole("button", { name: "Continue to Adaptive Questions" })
      .click();

    // Step 2: Adaptive follow-ups only
    await expect(
      page.getByRole("heading", { name: "Tailored operational follow-ups" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "Which property management workflows are the highest priority?"
      )
    ).toHaveCount(0);

    await page
      .getByText("Manual PDFs, invoices, forms, or document re-entry")
      .click();
    await page.getByText("Spreadsheets, shared drives & email").click();
    await page
      .getByRole("button", { name: "Continue to Project Constraints" })
      .click();

    // Step 3: Constraints
    await page
      .getByLabel("Current technology or integrations (optional)")
      .fill("Shared inbox, PDF attachments");
    await page
      .getByRole("button", { name: "Generate Personalized Blueprint" })
      .click();

    // Step 4: Recommendations + Architecture + Roadmap + Estimator
    const guidedPanel = page.getByRole("tabpanel", {
      name: "Guided Discovery",
    });
    await expect(
      guidedPanel.getByRole("heading", {
        name: "LLM Automation",
        exact: true,
      })
    ).toBeVisible();

    // Interactive Conceptual Architecture Node Inspection
    const humanReviewNode = page.getByRole("button", {
      name: /Human Review & Exception Queue/i,
    });
    await expect(humanReviewNode).toBeVisible();
    await humanReviewNode.click();
    await expect(humanReviewNode).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByText(/Included for safe rollout from manual workflows/i)
    ).toBeVisible();

    // Personalized 5-Stage Roadmap
    await expect(
      page.getByRole("heading", { name: "Personalized Planning Roadmap" })
    ).toBeVisible();
    await expect(page.getByText("5 Planning Stages")).toBeVisible();

    // Automation Impact Estimator recalculation
    await page.getByLabel("Operators / Staff").fill("10");
    await expect(
      page.getByText("330 hrs/mo", { exact: true }).first()
    ).toBeVisible();

    // Print / Save PDF stylesheet verification
    await expect(
      page.getByRole("button", { name: "Print / Save PDF" })
    ).toBeEnabled();
    await page.emulateMedia({ media: "print" });
    await expect(
      page.getByRole("article", { name: "Printable Project Blueprint Report" })
    ).toBeVisible();
    await expect(page.getByRole("banner")).not.toBeVisible();
    await page.emulateMedia({ media: "screen" });

    // Verify Markdown & JSON downloads include new architecture/roadmap/estimator sections
    const mdDownloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download .md" }).click();
    const mdDownload = await mdDownloadPromise;
    expect(mdDownload.suggestedFilename()).toMatch(
      /^cynbit-blueprint-brief-\d{4}-\d{2}-\d{2}\.md$/
    );
    const mdContent = await fs.readFile((await mdDownload.path())!, "utf8");
    expect(mdContent).toContain("## 3. Proposed Conceptual Solution Architecture");
    expect(mdContent).toContain("## 4. Suggested Project Scope & Implementation Roadmap");
    expect(mdContent).toContain("Stage 1: Requirement Discovery & Validation");
    expect(mdContent).not.toContain("jordan.demo@example.com");

    const jsonDownloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download .json" }).click();
    const jsonDownload = await jsonDownloadPromise;
    const jsonParsed = JSON.parse(
      await fs.readFile((await jsonDownload.path())!, "utf8")
    );
    expect(jsonParsed.piiIncluded).toBe(false);
    expect(jsonParsed.blueprint.architecture.isReady).toBe(true);
    expect(jsonParsed.blueprint.roadmap.stages).toHaveLength(5);

    // Optional Guided Demo Submission
    await page
      .getByLabel("Full Name (fictional encouraged) *")
      .fill("Jordan Demo");
    await page
      .getByLabel("Demo Email Address *")
      .fill("jordan.demo@example.com");
    await page
      .getByRole("button", { name: "Preview Simulated Demo Submission" })
      .click();
    await expect(
      page.getByText(/transmittedToCynbit: false, storedInDatabase: false/i)
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("handles insufficient-information and stale invalidation across exports and print view", async ({
    page,
  }) => {
    await page.goto("/");

    await page
      .getByRole("button", { name: "Continue to Adaptive Questions" })
      .click();
    await page
      .getByText("Still exploring — show me what to prepare first")
      .click();
    await page
      .getByRole("button", { name: "Continue to Project Constraints" })
      .click();
    await page
      .getByRole("button", { name: "Generate Personalized Blueprint" })
      .click();

    await expect(
      page.getByRole("heading", {
        name: "Not enough operational signal for a specific service match",
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Architecture Deferred Pending Scoping Context",
      })
    ).toBeVisible();

    // Edit Step 2 -> verify stale invalidation removes exports and print report
    await page.getByRole("button", { name: "Edit Adaptive Scope" }).click();
    await page
      .getByText("Too much manual data entry or document handling")
      .click();
    await page
      .getByRole("button", { name: "4. Blueprint (Refresh)" })
      .click();

    await expect(
      page.getByText(/Your inputs changed — this previous blueprint is now outdated/i)
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Download .md" })).toHaveCount(
      0
    );
    await expect(
      page.getByRole("button", { name: "Print / Save PDF" })
    ).toHaveCount(0);
    await expect(
      page.getByRole("article", { name: "Printable Project Blueprint Report" })
    ).toHaveCount(0);

    await page.getByRole("button", { name: "Regenerate Blueprint" }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "LLM Automation", exact: true })
    ).toBeVisible();
  });

  test("supports opt-in local draft recovery without persisting sensitive text notes", async ({
    page,
  }) => {
    await page.goto("/");

    await page
      .getByLabel(/Opt in: save non-sensitive selections locally/i)
      .check();
    await page
      .getByText("Centralize property units, tenants & rent collection")
      .click();
    await page
      .getByRole("button", { name: "Continue to Adaptive Questions" })
      .click();
    await page
      .getByRole("button", { name: "Continue to Project Constraints" })
      .click();
    await page
      .getByLabel("Additional project notes (optional)")
      .fill("CONFIDENTIAL_NOTE_MUST_NOT_PERSIST");

    const storedRaw = await page.evaluate(() =>
      window.localStorage.getItem("cynbit_blueprint_discovery_draft_v1")
    );
    expect(storedRaw).toBeTruthy();
    expect(storedRaw).not.toContain("CONFIDENTIAL_NOTE_MUST_NOT_PERSIST");

    await page.reload();
    await expect(
      page.getByRole("button", { name: "Restore Draft" })
    ).toBeVisible();
    await page.getByRole("button", { name: "Restore Draft" }).click();
    await expect(
      page.getByRole("heading", {
        name: /Operational scale, timeline & context/i,
      })
    ).toBeVisible();

    await page.getByRole("button", { name: "Reset Discovery" }).click();
    const afterReset = await page.evaluate(() =>
      window.localStorage.getItem("cynbit_blueprint_discovery_draft_v1")
    );
    expect(afterReset).toBeNull();
  });

  test("renders /evaluation page with interactive Before/After comparison and 24-scenario metrics", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/evaluation");
    await expect(
      page.getByRole("heading", {
        name: /Problem Analysis, Before\/After & Deterministic Engine Evaluation/i,
      })
    ).toBeVisible();
    await expect(page.getByText("Fixed Scenario Benchmark (24 Scenarios)")).toBeVisible();

    await page.getByRole("button", { name: "Multi-Location Brand" }).click();
    await expect(
      page.getByText(/Revio \(Primary Match\)/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "Insufficient Guard (2)" }).click();
    await expect(page.getByText(/Showing 2 of 24 locked scenarios/i)).toBeVisible();
    await page.getByRole("button", { name: "All Scenarios (24)" }).click();
    await expect(page.getByText(/Showing 24 of 24 locked scenarios/i)).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    const seriousOrCritical = axeResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(seriousOrCritical).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("preserves URL context parameters, handles malformed params, and completes Quick Inquiry", async ({
    page,
  }) => {
    await page.goto("/?product=tenantease");
    await expect(
      page.getByText(/Originating Context: TenantEase \(product\)/i)
    ).toBeVisible();

    const guidedTab = page.getByRole("tab", { name: "Guided Discovery" });
    await guidedTab.focus();
    await page.keyboard.press("ArrowRight");

    const quickTab = page.getByRole("tab", { name: "Quick Inquiry" });
    await expect(quickTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByText(/Carried context: TenantEase \(product\)/i)
    ).toBeVisible();

    await page
      .getByRole("button", { name: "Simulate Quick Inquiry (Demo)" })
      .click();
    await expect(page.locator("#quick-full-name-error")).toBeVisible();

    await page.getByLabel("Full Name *").fill("Alex Rivera (Demo)");
    await page.getByLabel("Email Address *").fill("alex.demo@example.com");
    await page
      .getByLabel("Project Message *")
      .fill("Evaluating TenantEase for 30 residential rental units.");
    await page
      .getByRole("button", { name: "Simulate Quick Inquiry (Demo)" })
      .click();
    await expect(
      page.getByText(/transmittedToCynbit = false \| storedInDatabase = false/i)
    ).toBeVisible();

    await page.goto("/?service=unknown-demo");
    await expect(
      page.getByText(/Unknown service parameter "unknown-demo" was ignored/i)
    ).toBeVisible();
  });

  test("passes automated axe accessibility audit, reduced-motion, and multi-width zero overflow checks", async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    }

    // Reduced motion check
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const flowAnimation = await page.evaluate(() => {
      const el = document.querySelector(".cb-flow-path");
      return el ? window.getComputedStyle(el).animationName : "none";
    });
    expect(flowAnimation).toBe("none");

    // Keyboard toggle on Step 1 objective card
    const firstObjectiveCheckbox = page
      .getByRole("group", { name: /Primary business goal/i })
      .locator('input[type="checkbox"]')
      .first();
    await firstObjectiveCheckbox.focus();
    await expect(firstObjectiveCheckbox).toBeFocused();
    await page.keyboard.press("Space");
    await expect(firstObjectiveCheckbox).toBeChecked();

    // Axe WCAG audit & skip-link check on initial view & Step 4
    await expect(
      page.getByRole("link", { name: "Skip to main content" })
    ).toHaveAttribute("href", "#main-content");
    const homeAxe = await new AxeBuilder({ page }).analyze();
    expect(
      homeAxe.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);

    await page.getByRole("button", { name: /Multi-Location Review Sync/i }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "Revio", exact: true })
    ).toBeVisible();

    const step4Axe = await new AxeBuilder({ page }).analyze();
    expect(
      step4Axe.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);
  });

  test("supports Phase 4 hero tracks, Bento showcase, motion toggle, architecture canvas zoom/fullscreen, and 90-second tour", async ({
    page,
  }) => {
    await page.goto("/");

    // Interactive Hero chamber preview switching (with no tour auto-start)
    await expect(
      page.getByRole("dialog", { name: "90-second interactive reviewer tour" })
    ).toHaveCount(0);
    const previewGroup = page.getByRole("group", {
      name: "Preview transformation examples",
    });
    await previewGroup.getByRole("button", { name: "Property Ops" }).click();
    await expect(page.getByText("100 / 100 rule fit")).toBeVisible();

    // Hero track preview + Phase 4.2 Scroll-Driven Storytelling + 3D/SVG backdrop
    await page.locator("#scroll-story").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("heading", {
        name: /From scattered inquiry to engineered system blueprint/i,
      })
    ).toBeVisible();

    // Bento showcase interactive switching & INR micro-calculator
    await page.getByRole("button", { name: "?product=revio" }).click();
    await expect(
      page.getByText(/Multi-branch review sync & sentiment governance/i)
    ).toBeVisible();
    await page.getByRole("button", { name: "60%" }).click();
    await expect(page.getByText(/\+99 hrs\/mo/i)).toBeVisible();

    // Explicit Motion toggle verification
    const motionBtn = page.getByRole("button", { name: /Motion: On/i });
    await motionBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await page.getByRole("button", { name: /Motion: Off/i }).click();
    await expect(page.locator("html")).not.toHaveAttribute("data-motion");

    // 90-second Interactive Reviewer Tour driving real app state & real recommendation API
    await page
      .getByRole("button", { name: "Explore a 90-second interactive demo" })
      .click();
    const tourDialog = page.getByRole("dialog", {
      name: "90-second interactive reviewer tour",
    });
    await expect(tourDialog).toBeVisible();
    await expect(tourDialog.getByText("Beat 1 of 8")).toBeVisible();

    // Advance Beat 1 -> 2 -> 3 -> 4 -> 5 (triggers live /api/blueprint/recommend)
    await tourDialog.getByRole("button", { name: "Next" }).click();
    await expect(tourDialog.getByText("Beat 2 of 8")).toBeVisible();
    await tourDialog.getByRole("button", { name: "Next" }).click();
    await expect(tourDialog.getByText("Beat 3 of 8")).toBeVisible();
    await tourDialog.getByRole("button", { name: "Next" }).click();
    await expect(tourDialog.getByText("Beat 4 of 8")).toBeVisible();
    await tourDialog.getByRole("button", { name: "Next" }).click();
    await expect(tourDialog.getByText("Beat 5 of 8")).toBeVisible();

    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "LLM Automation", exact: true })
    ).toBeVisible();

    // Advance to Architecture Canvas beat & verify Zoom + Fullscreen controls
    await tourDialog.getByRole("button", { name: "Next" }).click();
    await expect(tourDialog.getByText("Beat 6 of 8")).toBeVisible();

    await page
      .getByRole("button", { name: "Zoom in architecture diagram" })
      .first()
      .click();
    await expect(
      page.getByRole("button", { name: /Reset zoom to fit view/i }).first()
    ).toContainText("110%");

    await page
      .getByRole("button", { name: "Expand architecture diagram fullscreen" })
      .click();
    await expect(
      page.getByRole("dialog", { name: /Document Ingestion/i })
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /Document Ingestion/i })
    ).toHaveCount(0);

    await tourDialog.getByRole("button", { name: "Exit interactive tour" }).click();
    await expect(tourDialog).toHaveCount(0);
  });
});
