import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser check for Card (ticket #250, React row 6). jsdom has no layout,
 * so this is the only check that a header image fills a constrained header.
 */
test("React/Card: a header image fills the header width", async ({ page }) => {
  await page.goto(storyUrl("react-card--header-image"));
  const header = page.locator(".u-card-header");
  const image = header.locator("img");
  await expect(image).toHaveCount(1);
  const h = (await header.boundingBox())!;
  const i = (await image.boundingBox())!;
  expect(h.width).toBeLessThan(600);
  expect(Math.abs(i.width - h.width)).toBeLessThanOrEqual(1);
});
