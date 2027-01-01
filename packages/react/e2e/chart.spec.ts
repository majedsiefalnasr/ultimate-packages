import { expect, test } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Chart (ticket #251). jsdom has no canvas, so these are
 * the only checks that the real chart.js draws into UChart, that the canvas is
 * labelled, and that a real click reaches `select`.
 */
const PREFIX = "react";

async function paintedPixels(page: import("@playwright/test").Page) {
  return page.locator("canvas").evaluate((el) => {
    const canvas = el as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let n = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 0) n++;
    return n;
  });
}

for (const [story, label] of [
  ["line", "Monthly sales line chart"],
  ["bar", "Monthly sales bar chart"],
  ["pie", "Share by category pie chart"],
] as const) {
  test(`React/Chart ${story}: draws and is labelled`, async ({ page }) => {
    await page.goto(storyUrl(`${PREFIX}-chart--${story}`));
    const canvas = page.locator(".u-chart canvas");
    await expect(canvas).toHaveCount(1);
    await expect(canvas).toHaveAttribute("role", "img");
    await expect(canvas).toHaveAttribute("aria-label", label);
    await expect.poll(() => paintedPixels(page)).toBeGreaterThan(500);
  });
}

test("React/Chart bar: a real click on a bar is read through getChart", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-chart--bar`));
  const canvas = page.locator(".u-chart canvas");
  await expect.poll(() => paintedPixels(page)).toBeGreaterThan(500);
  await expect(page.getByTestId("selected")).toHaveText("none");
  const box = (await canvas.boundingBox())!;
  // Third bar (value 14, the tallest): ~62% across, near the bottom of the plot area.
  await page.mouse.click(box.x + box.width * 0.62, box.y + box.height * 0.8);
  await expect(page.getByTestId("selected")).not.toHaveText("none");
});

for (const story of ["line", "bar", "pie"] as const) {
  test(`React/Chart ${story}: accessibility scan`, async ({ page }, testInfo) => {
    await page.goto(storyUrl(`${PREFIX}-chart--${story}`));
    await expect.poll(() => paintedPixels(page)).toBeGreaterThan(500);
    await runAccessibilityScan(page, testInfo, `${PREFIX}-chart--${story}`);
  });
}

test("React/Chart line: the canvas follows its container when the container is resized", async ({
  page,
}) => {
  await page.goto(storyUrl(`${PREFIX}-chart--line`));
  const canvas = page.locator(".u-chart canvas");
  await expect.poll(() => paintedPixels(page)).toBeGreaterThan(500);
  const wide = (await canvas.boundingBox())!.width;
  await page.locator(".u-chart").evaluate((el) => ((el as HTMLElement).style.width = "240px"));
  await expect.poll(async () => (await canvas.boundingBox())!.width).toBeLessThan(wide - 100);
  await expect.poll(() => paintedPixels(page)).toBeGreaterThan(500);
});
