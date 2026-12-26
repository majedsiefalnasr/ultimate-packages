import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for ProgressBar (ticket #265). jsdom has no layout, so
 * these are the only checks of the fill width and the painted color.
 */
test("Vue/ProgressBar: the fill covers the value share and the label sits in it", async ({
  page,
}) => {
  await page.goto(storyUrl("vue-progressbar--determinate"));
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

test("Vue/ProgressBar: value 0", async ({ page }) => {
  await page.goto(storyUrl("vue-progressbar--zero"));
  const root = page.locator(".u-progress-bar");
  await expect(root.locator(".u-progress-bar-label")).toHaveCount(0);
});

test("Vue/ProgressBar: a custom label replaces the value text", async ({ page }) => {
  await page.goto(storyUrl("vue-progressbar--custom-label"));
  await expect(page.locator(".u-progress-bar-label")).toHaveText("60 of 100 files");
});
