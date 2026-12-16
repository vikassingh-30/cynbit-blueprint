import fs from "node:fs/promises";
import { expect, test } from "@playwright/test";

test.describe("Cynbit Blueprint — End-to-End Journeys", () => {
  test("completes full Guided Discovery flow, downloads .md and .json briefs, and submits safe demo receipt", async ({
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
        name: /Turn vague inquiries into explainable project blueprints/i,
      })
    ).toBeVisible();

    // Step 1: Select objective, industry, maturity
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

    // Step 2: Adaptive follow-up questions only
    await expect(
      page.getByRole("heading", { name: "Tailored operational follow-ups" })
    ).toBeVisible();
    await expect(
      page.getByText("Which property management workflows are the highest priority?")
    ).toHaveCount(0);

    await page
      .getByText("Manual PDFs, invoices, forms, or document re-entry")
      .click();
    await page.getByText("Spreadsheets, shared drives & email").click();
    await page
      .getByRole("button", { name: "Continue to Project Constraints" })
      .click();

    // Step 3: Constraints
    await expect(
      page.getByRole("heading", {
        name: /Operational scale, timeline & context/i,
      })
    ).toBeVisible();
    await page
      .getByLabel("Current technology or integrations (optional)")
      .fill("Shared inbox, PDF attachments");
    await page
      .getByRole("button", { name: "Generate Personalized Blueprint" })
      .click();

    // Step 4: Personalized Blueprint
    await expect(
      page.getByRole("heading", {
        name: "Your structured project brief & recommendations",
      })
    ).toBeVisible();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "LLM Automation", exact: true })
    ).toBeVisible();

    // Verify Markdown download
    const mdDownloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download .md" }).click();
    const mdDownload = await mdDownloadPromise;
    expect(mdDownload.suggestedFilename()).toMatch(
      /^cynbit-blueprint-brief-\d{4}-\d{2}-\d{2}\.md$/
    );
    const mdPath = await mdDownload.path();
    expect(mdPath).toBeTruthy();
    const mdContent = await fs.readFile(mdPath!, "utf8");
    expect(mdContent).toContain("# Cynbit Blueprint — Project Discovery Brief");
    expect(mdContent).toContain("LLM Automation");
    expect(mdContent).not.toContain("jordan.demo@example.com");

    // Verify JSON download
    const jsonDownloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download .json" }).click();
    const jsonDownload = await jsonDownloadPromise;
    expect(jsonDownload.suggestedFilename()).toMatch(
      /^cynbit-blueprint-brief-\d{4}-\d{2}-\d{2}\.json$/
    );
    const jsonPath = await jsonDownload.path();
    const jsonParsed = JSON.parse(await fs.readFile(jsonPath!, "utf8"));
    expect(jsonParsed.piiIncluded).toBe(false);
    expect(jsonParsed.blueprint.primaryRecommendation.id).toBe("llm-automation");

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
      page.getByText(/Demo Receipt DEMO-/i)
    ).toBeVisible();
    await expect(
      page.getByText(/transmittedToCynbit: false, storedInDatabase: false/i)
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("handles insufficient-information and exploratory uncertainty paths with stale regeneration", async ({
    page,
  }) => {
    await page.goto("/");

    // Keep "Not sure yet" & "Not sure / Need assessment"
    await page
      .getByRole("button", { name: "Continue to Adaptive Questions" })
      .click();

    await expect(
      page.getByText("Which day-to-day pain point feels closest to your situation?")
    ).toBeVisible();
    await page
      .getByText("Still exploring — show me what to prepare first")
      .click();
    await page
      .getByRole("button", { name: "Continue to Project Constraints" })
      .click();
    await page
      .getByRole("button", { name: "Generate Personalized Blueprint" })
      .click();

    // Verify insufficient-information guard
    await expect(
      page.getByRole("heading", {
        name: "Not enough operational signal for a specific service match",
      })
    ).toBeVisible();

    // Edit Step 2 to provide a concrete pain area
    await page.getByRole("button", { name: "Edit Adaptive Scope" }).click();
    await page
      .getByText("Too much manual data entry or document handling")
      .click();

    // Stale notice and Refresh Step 4
    await expect(
      page.getByText(/Answers changed since your previous blueprint/i)
    ).toBeVisible();
    await page
      .getByRole("button", { name: "4. Blueprint (Refresh)" })
      .click();
    await expect(
      page.getByText(/Your inputs changed — this previous blueprint is now outdated/i)
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Download .md" })).toHaveCount(
      0
    );

    await page.getByRole("button", { name: "Regenerate Blueprint" }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "LLM Automation", exact: true })
    ).toBeVisible();
  });

  test("runs all three demonstration scenarios via the backend engine", async ({
    page,
  }) => {
    await page.goto("/");

    const guidedPanel = page.getByRole("tabpanel", {
      name: "Guided Discovery",
    });

    await page.getByRole("button", { name: /Property & Rent Operations/i }).click();
    await expect(
      guidedPanel.getByRole("heading", { name: "TenantEase", exact: true })
    ).toBeVisible();

    await page.getByRole("button", { name: /Multi-Location Review Sync/i }).click();
    await expect(
      guidedPanel.getByRole("heading", { name: "Revio", exact: true })
    ).toBeVisible();

    await page.getByRole("button", { name: /Automated Document Handling/i }).click();
    await expect(
      guidedPanel.getByRole("heading", { name: "LLM Automation", exact: true })
    ).toBeVisible();
  });

  test("preserves URL context parameters, handles malformed/conflicting parameters, and completes Quick Inquiry", async ({
    page,
  }) => {
    // 1. Valid product context
    await page.goto("/?product=tenantease");
    await expect(
      page.getByText(/Originating Context: TenantEase \(product\)/i)
    ).toBeVisible();

    // Switch to Quick Inquiry via keyboard ArrowRight on tablist
    const guidedTab = page.getByRole("tab", { name: "Guided Discovery" });
    await guidedTab.focus();
    await page.keyboard.press("ArrowRight");

    const quickTab = page.getByRole("tab", { name: "Quick Inquiry" });
    await expect(quickTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByText(/Carried context: TenantEase \(product\)/i)
    ).toBeVisible();

    // Validation failure on empty quick submit
    await page
      .getByRole("button", { name: "Simulate Quick Inquiry (Demo)" })
      .click();
    await expect(page.locator("#quick-full-name-error")).toBeVisible();
    await expect(page.locator("#quick-email-error")).toBeVisible();
    await expect(page.locator("#quick-message-error")).toBeVisible();

    // Valid quick submission
    await page.getByLabel("Full Name *").fill("Alex Rivera (Demo)");
    await page.getByLabel("Email Address *").fill("alex.demo@example.com");
    await page
      .getByLabel("Project Message *")
      .fill("Evaluating TenantEase for 30 residential rental units.");
    await page
      .getByRole("button", { name: "Simulate Quick Inquiry (Demo)" })
      .click();

    await expect(
      page.getByText(/Simulated Quick Inquiry Receipt — DEMO-/i)
    ).toBeVisible();
    await expect(
      page.getByText(/transmittedToCynbit = false \| storedInDatabase = false/i)
    ).toBeVisible();

    // 2. Malformed & conflicting URL parameters
    await page.goto("/?service=unknown-demo");
    await expect(
      page.getByText(/Unknown service parameter "unknown-demo" was ignored/i)
    ).toBeVisible();

    await page.goto("/?service=autonomous-agents&product=revio");
    await expect(
      page.getByText(/prioritizing "Autonomous Agents"/i)
    ).toBeVisible();
  });

  test("supports keyboard navigation and renders with zero horizontal overflow at 375x812 mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const initialOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(initialOverflow).toBeLessThanOrEqual(0);

    // Keyboard check: toggle checkbox option via Space
    const firstCheckbox = page.locator('input[type="checkbox"]').first();
    await firstCheckbox.focus();
    await expect(firstCheckbox).toBeFocused();
    await page.keyboard.press("Space");
    await expect(firstCheckbox).toBeChecked();

    // Trigger scenario and verify mobile Step 4 overflow
    await page.getByRole("button", { name: /Property & Rent Operations/i }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "TenantEase", exact: true })
    ).toBeVisible();

    const step4Overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(step4Overflow).toBeLessThanOrEqual(0);
  });

  test("enforces accessible landmarks, labels, skip link, and non-skipped heading hierarchy", async ({
    page,
  }) => {
    await page.goto("/");

    // Skip link present
    const skipLink = page.getByRole("link", {
      name: "Skip to The Blueprint workspace",
    });
    await expect(skipLink).toHaveAttribute("href", "#blueprint-builder");

    // Landmarks present (single main, banner, navigation, contentinfo)
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);

    // Check heading hierarchy on initial load (h1 -> h2 -> h3, no skipped levels)
    const initialHeadings = await page.evaluate(() =>
      Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map(
        (el) => Number(el.tagName.slice(1))
      )
    );
    expect(initialHeadings[0]).toBe(1);
    expect(initialHeadings.filter((lvl) => lvl === 1)).toHaveLength(1);
    for (let i = 1; i < initialHeadings.length; i++) {
      expect(initialHeadings[i]! - initialHeadings[i - 1]!).toBeLessThanOrEqual(
        1
      );
    }

    // Generate Step 4 and verify heading hierarchy & unlabeled controls check
    await page.getByRole("button", { name: /Multi-Location Review Sync/i }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: "Guided Discovery" })
        .getByRole("heading", { name: "Revio", exact: true })
    ).toBeVisible();

    const step4Headings = await page.evaluate(() =>
      Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map(
        (el) => Number(el.tagName.slice(1))
      )
    );
    for (let i = 1; i < step4Headings.length; i++) {
      expect(step4Headings[i]! - step4Headings[i - 1]!).toBeLessThanOrEqual(1);
    }

    const unlabeledControls = await page.evaluate(() => {
      const controls = Array.from(
        document.querySelectorAll("input, select, textarea")
      );
      return controls
        .filter((el) => {
          const id = el.getAttribute("id");
          const hasLabel =
            (id && document.querySelector(`label[for="${id}"]`)) ||
            el.closest("label") ||
            el.getAttribute("aria-label") ||
            el.getAttribute("aria-labelledby");
          return !hasLabel;
        })
        .map((el) => el.outerHTML);
    });
    expect(unlabeledControls).toEqual([]);
  });
});
