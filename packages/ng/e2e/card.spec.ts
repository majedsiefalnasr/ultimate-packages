import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Card (ticket #250, Angular rows 1 and 4). jsdom has
 * no layout, so these are the only checks of mask geometry over a card target
 * and of empty-wrapper spacing.
 */
test("Ng/Card: a BlockUI target mask covers the card", async ({ page }) => {
  await page.goto(storyUrl("ng-card--blocked-target"));
  const card = page.locator("u-card");
  const mask = card.locator(".u-blockui-mask");
  await expect(mask).toHaveCount(1);
  const c = (await card.boundingBox())!;
  const m = (await mask.boundingBox())!;
  for (const k of ["x", "y", "width", "height"] as const)
    expect(Math.abs(m[k] - c[k]), k).toBeLessThanOrEqual(2);
});

test("Ng/Card: empty header and footer wrappers take no space", async ({ page }) => {
  await page.goto(storyUrl("ng-card--empty-regions"));
  await expect(page.locator(".u-card-body")).toHaveCount(1);
  for (const part of ["header", "footer"]) {
    const wrapper = page.locator(`.u-card-${part}`);
    await expect(wrapper).toHaveCount(1);
    expect(await wrapper.evaluate((el) => getComputedStyle(el).display)).toBe("contents");
    expect(await wrapper.boundingBox()).toBeNull();
  }
});
