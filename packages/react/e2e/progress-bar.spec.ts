import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for ProgressBar (ticket #265). jsdom has no layout, so
 * these are the only checks of the fill width and the painted color.
 */
test("React/ProgressBar: the fill covers the value share and the label sits in it", async ({
  page,
}) => {
  await page.goto(storyUrl("react-progressbar--determinate"));
  const root = page.locator(".u-progress-bar");
  const fill = root.locator(".u-progress-bar-value");
  await expect
    .poll(async () => {
      const [f, r] = [(await fill.boundingBox())!, (await root.boundingBox())!];
      return Math.abs(f.width - r.width * 0.6);
    })
    .toBeLessThanOrEqual(1);
  await expect(root.locator(".u-progress-bar-label")).toHaveText("60%");
  await expect(root).toHaveAttribute("aria-valuenow", "60");
});

test("React/ProgressBar: value 0", async ({ page }) => {
  await page.goto(storyUrl("react-progressbar--zero"));
  const root = page.locator(".u-progress-bar");
  const fill = (await root.locator(".u-progress-bar-value").boundingBox())!;
  const box = (await root.boundingBox())!;
  expect(Math.abs(fill.width - box.width * 0.02)).toBeLessThanOrEqual(1);
  await expect(root.locator(".u-progress-bar-label")).toHaveText("0%");
});

test("React/ProgressBar: a custom label replaces the value text", async ({ page }) => {
  await page.goto(storyUrl("react-progressbar--custom-label"));
  await expect(page.locator(".u-progress-bar-label")).toHaveText("60 of 100 files");
});

test("React/ProgressBar: color paints the fill and the indeterminate sweep", async ({ page }) => {
  await page.goto(storyUrl("react-progressbar--color"));
  const values = page.locator(".u-progress-bar-value");
  await expect(values).toHaveCount(2);
  await expect(values.nth(0)).toHaveCSS("background-color", "rgb(200, 0, 0)");
  const sweep = await values
    .nth(1)
    .evaluate((el) => getComputedStyle(el, "::before").backgroundColor);
  expect(sweep).toBe("rgb(200, 0, 0)");
});
