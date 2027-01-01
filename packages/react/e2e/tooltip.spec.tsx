import { expect, test, type Locator } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser coverage for UTooltip (React/Tooltip): placement, viewport
 * collision, mouse tracking and the `aria-describedby` relationship, which
 * jsdom cannot check because it does no layout.
 */
async function box(locator: Locator) {
  const result = await locator.boundingBox();
  expect(result).not.toBeNull();
  return result!;
}

/** Moves an element to a fixed place in the viewport. */
async function pin(locator: Locator, style: Record<string, string>) {
  await locator.evaluate((el, next) => {
    Object.assign((el as HTMLElement).style, { position: "fixed", ...next });
  }, style);
}

test.describe("React/Tooltip", () => {
  test("Default story: places the tooltip beside the target and describes it", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--default"));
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
  });

  test("Default story: flips to the left at the right viewport edge", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--default"));
    const button = page.getByRole("button", { name: "Hover me" });
    await pin(button, { right: "0px", top: "100px" });

    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toHaveClass(/u-tooltip-left/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.x + panel.width).toBeCloseTo(target.x, 0);
  });

  test("Mouse Track story: the tooltip follows the pointer", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--mouse-track"));
    const button = page.getByRole("button", { name: "Hover me" });
    // Away from the edges, where the tooltip would be clamped to the viewport.
    await pin(button, { left: "300px", top: "200px" });
    const target = await box(button);
    const tooltip = page.locator('[role="tooltip"]');

    await page.mouse.move(target.x + 5, target.y + 5);
    await expect(tooltip).toBeVisible();
    await page.mouse.move(target.x + 10, target.y + 5);
    const first = await box(tooltip);
    await page.mouse.move(target.x + 40, target.y + 5);
    await expect.poll(async () => (await box(tooltip)).x).toBeCloseTo(first.x + 30, 0);
    await expect(button).toHaveAccessibleDescription("Save changes");
  });

  test("Default story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--default"));
    const button = page.getByRole("button", { name: "Hover me" });
    await expect(button).toBeVisible();
    await button.hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Default story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-tooltip--default"));
    await page.getByRole("button", { name: "Hover me" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, "react-tooltip--default");
  });

  test("Left Position story: opens on the left when there is room", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--left-position"));
    const button = page.getByRole("button", { name: "Hover me" });
    await button.hover();
    const tooltip = page.locator('[role="tooltip"]');
    await expect(tooltip).toHaveClass(/u-tooltip-left/);

    const target = await box(button);
    const panel = await box(tooltip);
    expect(panel.x + panel.width).toBeCloseTo(target.x, 0);
  });

  test("Left Position story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--left-position"));
    await page.getByRole("button", { name: "Hover me" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Left Position story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-tooltip--left-position"));
    await page.getByRole("button", { name: "Hover me" }).hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, "react-tooltip--left-position");
  });

  test("Disabled story: real hover never creates a tooltip node at all", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--disabled"));
    const button = page.getByRole("button", { name: "Hover me" });
    await button.hover();
    await expect(page.locator('[role="tooltip"]')).toHaveCount(0);
  });

  test("Disabled story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-tooltip--disabled"));
    await expect(page.getByRole("button", { name: "Hover me" })).toBeVisible();
    await expect(page).toHaveScreenshot();
  });

  test("Disabled story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-tooltip--disabled"));
    await runAccessibilityScan(page, testInfo, "react-tooltip--disabled");
  });
});
