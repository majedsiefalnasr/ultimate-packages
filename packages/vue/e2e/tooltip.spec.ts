import { expect, test, type Locator } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser coverage for v-tooltip (Vue/Tooltip): visibility, placement,
 * viewport collision, content sizing and the `aria-describedby` relationship,
 * which jsdom cannot check because it does no layout.
 */
async function box(locator: Locator) {
  const result = await locator.boundingBox();
  expect(result).not.toBeNull();
  return result!;
}

test.describe("Vue/Tooltip", () => {
  test("Default story: places the tooltip beside the target and describes it", async ({ page }) => {
    await page.goto(storyUrl("vue-tooltip--default"));
    const button = page.getByRole("button", { name: "Hover me" });
    await expect(button).toBeVisible();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(0);

    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText("Save changes");
    await expect(button).toHaveAccessibleDescription("Save changes");
    await expect(tooltip).toHaveClass(/u-tooltip-right/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.x).toBeCloseTo(target.x + target.width, 0);
    expect(panel.y + panel.height / 2).toBeCloseTo(target.y + target.height / 2, 0);
    // fitContent: the box is no wider than its text needs.
    expect(panel.width).toBeLessThan(200);
  });

  test("Default story: flips to the left at the right viewport edge", async ({ page }) => {
    await page.goto(storyUrl("vue-tooltip--default"));
    const button = page.getByRole("button", { name: "Hover me" });
    await button.evaluate((el) => {
      Object.assign((el as HTMLElement).style, { position: "fixed", right: "0px", top: "100px" });
    });

    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toHaveClass(/u-tooltip-left/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.x + panel.width).toBeCloseTo(target.x, 0);
  });

  test("Default story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("vue-tooltip--default"));
    await page.getByRole("button", { name: "Hover me" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, "vue-tooltip--default");
  });

  test("Default story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("vue-tooltip--default"));
    const button = page.getByRole("button", { name: "Hover me" });
    await expect(button).toBeVisible();
    await button.hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Disabled story: real hover never creates a tooltip node at all", async ({ page }) => {
    await page.goto(storyUrl("vue-tooltip--disabled"));
    const button = page.getByRole("button", { name: "Hover me (disabled)" });
    await button.hover();
    // Distinct from the enabled story's node-exists-and-is-visible state:
    // `showTooltip()` short-circuits at `if (binding.disabled || ...)
    // return;` before the panel is ever created, so the Portal-equivalent
    // `document.body.appendChild` never runs at all.
    await expect(page.locator('[role="tooltip"]')).toHaveCount(0);
  });

  test("Disabled story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("vue-tooltip--disabled"));
    await expect(page.getByRole("button", { name: "Hover me (disabled)" })).toBeVisible();
    await expect(page).toHaveScreenshot();
  });

  test("Disabled story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("vue-tooltip--disabled"));
    await runAccessibilityScan(page, testInfo, "vue-tooltip--disabled");
  });
});
