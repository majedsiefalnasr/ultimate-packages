import { expect, test, type Locator } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser coverage for UTooltip (Ng/Tooltip): visibility, placement,
 * viewport collision, ellipsis-only display and the `aria-describedby`
 * relationship, which jsdom cannot check because it does no layout.
 */
async function box(locator: Locator) {
  const result = await locator.boundingBox();
  expect(result).not.toBeNull();
  return result!;
}

test.describe("Ng/Tooltip", () => {
  test("Default story: flips below a target at the top edge and describes it", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--default"));
    const button = page.getByRole("button", { name: "Save" });
    await expect(button).toBeVisible();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(0);

    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText("Save changes");
    await expect(button).toHaveAccessibleDescription("Save changes");
    // The story's button sits at the top of the page, so "top" does not fit.
    await expect(tooltip).toHaveClass(/u-tooltip-bottom/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.y).toBeCloseTo(target.y + target.height, 0);
    expect(panel.x).toBeGreaterThanOrEqual(0);
  });

  test("Default story: opens above the target when there is room", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--default"));
    const button = page.getByRole("button", { name: "Save" });
    await button.evaluate((el) => {
      Object.assign((el as HTMLElement).style, { position: "fixed", left: "200px", top: "200px" });
    });

    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toHaveClass(/u-tooltip-top/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.y + panel.height).toBeCloseTo(target.y, 0);
    expect(panel.x + panel.width / 2).toBeCloseTo(target.x + target.width / 2, 0);
    // fitContent: the box is no wider than its text needs.
    expect(panel.width).toBeLessThan(200);
  });

  test("Show On Ellipsis story: only a truncated target gets a tooltip", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--show-on-ellipsis"));
    const tooltip = page.locator('[role="tooltip"]');

    await page.getByRole("button", { name: "Short" }).hover();
    await expect(tooltip).toHaveCount(0);

    const long = page.getByRole("button", { name: "A very long label that is cut off" });
    await long.hover();
    await expect(tooltip).toBeVisible();
    await expect(long).toHaveAccessibleDescription("Full label");
  });

  test("Default story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--default"));
    const button = page.getByRole("button", { name: "Save" });
    await expect(button).toBeVisible();
    await button.hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Default story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("ng-tooltip--default"));
    await page.getByRole("button", { name: "Save" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, "ng-tooltip--default");
  });

  test("Right Position story: real hover applies the right-position class and computes a real left offset past the trigger", async ({
    page,
  }) => {
    await page.goto(storyUrl("ng-tooltip--right-position"));
    const button = page.getByRole("button", { name: "Save" });
    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toHaveCount(1);
    await expect(tooltip).toHaveClass(/u-tooltip-right/);

    const buttonBox = await button.boundingBox();
    const styleLeft = await tooltip.evaluate((el) =>
      Number.parseFloat((el as HTMLElement).style.left)
    );
    expect(buttonBox).not.toBeNull();
    if (buttonBox) {
      // Real computed left offset must sit at or past the button's real
      // right edge — proves align()'s real right-position math against
      // the button's genuine layout box, not jsdom's always-zeroed rect.
      expect(styleLeft).toBeGreaterThanOrEqual(buttonBox.x + buttonBox.width - 1);
    }
  });

  test("Right Position story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--right-position"));
    await page.getByRole("button", { name: "Save" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Right Position story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("ng-tooltip--right-position"));
    await page.getByRole("button", { name: "Save" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, "ng-tooltip--right-position");
  });

  test("Disabled story: real hover never creates a tooltip node at all", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--disabled"));
    const button = page.getByRole("button");
    await button.hover();
    // Distinct from the enabled stories' node-exists-and-is-visible state:
    // uTooltipDisabled short-circuits show() before create() ever runs,
    // so no tooltip node is created at all, not merely hidden.
    await expect(page.locator('[role="tooltip"]')).toHaveCount(0);
  });

  test("Disabled story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("ng-tooltip--disabled"));
    await expect(page.getByRole("button")).toBeVisible();
    await expect(page).toHaveScreenshot();
  });

  test("Disabled story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("ng-tooltip--disabled"));
    await runAccessibilityScan(page, testInfo, "ng-tooltip--disabled");
  });
});
