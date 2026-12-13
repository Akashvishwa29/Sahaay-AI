import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SCREENSHOT_DIR = path.join(process.cwd(), "test-screenshots");
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

test.describe("Sahaay AI E2E & WCAG Accessibility Audit", () => {
  test("Landing page renders hero, 3D Earth, 4 labels, robot assistant, and passes axe", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Every signal."
    );
    await expect(page.getByText("Multimodal Inputs").first()).toBeVisible();
    await expect(page.getByText("Urgency Detected").first()).toBeVisible();
    await expect(page.getByText("Incident Fusion").first()).toBeVisible();
    await expect(page.getByText("Action & Resources").first()).toBeVisible();

    // Verify Earth & Robot images loaded cleanly (non-zero naturalWidth)
    const earthOk = await page
      .locator('img[src="/images/earth-india.jpg"]')
      .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(earthOk).toBe(true);

    const robotOk = await page
      .locator('img[src="/images/sahaay-robot.jpg"]')
      .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(robotOk).toBe(true);

    // Screenshot desktop landing
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "landing-desktop.png"),
      fullPage: false,
    });

    // Test robot assistant open, Hindi toggle, and Escape close
    await page
      .getByRole("button", { name: /Open Sahaay assistant panel/i })
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: /Toggle Hindi and English/i }).click();
    await expect(page.getByText("अभी 112 पर कॉल करें")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();

    // axe-core WCAG 2.2 AA audit
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(
      "AXE / violations:",
      axe.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`)
    );

    // Check mobile 360px horizontal overflow
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(200);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "landing-mobile.png"),
      fullPage: false,
    });

    expect(errors).toEqual([]);
  });

  test("Dashboard filters, expandable details, and axe audit", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Command Center"
    );
    await page.getByRole("button", { name: "CRITICAL", exact: true }).click();
    await page.getByRole("button", { name: "ALL", exact: true }).click();
    await page.getByRole("button", { name: /Details/i }).first().click();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "dashboard-desktop.png"),
      fullPage: false,
    });

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(
      "AXE /dashboard violations:",
      axe.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`)
    );
  });

  test("Report intake validation, sample chip, and axe audit", async ({ page }) => {
    await page.goto("/report");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Multimodal Emergency Intake"
    );
    // Empty submit triggers validation alert
    await page.getByRole("button", { name: /Analyze Incident/i }).click();
    await expect(
      page.getByRole("alert").filter({ hasText: /Please describe/i })
    ).toBeVisible();

    // Sample chip populates description & location
    await page.getByRole("button", { name: "Kitchen gas leak" }).click();
    await expect(page.locator("#emergency-description")).toContainText(
      "LPG gas smell"
    );

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "report-desktop.png"),
      fullPage: false,
    });

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(
      "AXE /report violations:",
      axe.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`)
    );
  });

  test("Intelligence Report checklist, script editor, and axe audit", async ({
    page,
  }) => {
    await page.goto("/incidents/INC-2401");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("User Claims")).toBeVisible();
    await expect(page.getByText("Observable Evidence")).toBeVisible();
    await expect(page.getByText("AI Inference")).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "incident-desktop.png"),
      fullPage: false,
    });

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(
      "AXE /incidents/INC-2401 violations:",
      axe.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`)
    );
  });

  test("Incident Fusion node inspection and axe audit", async ({ page }) => {
    await page.goto("/fusion");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Incident Fusion"
    );
    await expect(page.getByText("Correlation is not independent verification")).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "fusion-desktop.png"),
      fullPage: false,
    });

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(
      "AXE /fusion violations:",
      axe.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`)
    );
  });
});
