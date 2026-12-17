import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for DataScroller (ticket #252, React rows 5, 6 and 12).
 * jsdom has no layout, so these are the only checks of real scroll geometry.
 */
test("React/DataScroller: inline content scrolls on its own, header and footer stay outside", async ({
  page,
}) => {
  await page.goto(storyUrl("react-datascroller--inline"));
  const root = page.locator(".u-data-scroller");
  const content = page.locator(".u-data-scroller-content");
  const header = page.locator(".u-data-scroller-header");
  const footer = page.locator(".u-data-scroller-footer");
  await expect(content).toBeVisible();

  const metrics = await content.evaluate((el) => ({
    overflows: el.scrollHeight > el.clientHeight,
    clientHeight: el.clientHeight,
    overflowY: getComputedStyle(el).overflowY,
  }));
  expect(metrics.overflows).toBe(true);
  expect(metrics.clientHeight).toBeLessThanOrEqual(200);
  expect(["auto", "scroll"]).toContain(metrics.overflowY);

  const headerBefore = (await header.boundingBox())!;
  const footerBefore = (await footer.boundingBox())!;
  await content.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect.poll(() => content.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  expect(await root.evaluate((el) => el.scrollTop)).toBe(0);
  expect((await header.boundingBox())!.y).toBe(headerBefore.y);
  expect((await footer.boundingBox())!.y).toBe(footerBefore.y);

  const contentBox = (await content.boundingBox())!;
  const headerBox = (await header.boundingBox())!;
  expect(headerBox.y + headerBox.height).toBeLessThanOrEqual(contentBox.y + 1);
  expect(footerBefore.y).toBeGreaterThanOrEqual(contentBox.y + contentBox.height - 1);
});

test("React/DataScroller: scrolling the window to the bottom loads the next window", async ({
  page,
}) => {
  await page.goto(storyUrl("react-datascroller--window-scroll"));
  const items = page.locator(".u-data-scroller-item");
  await expect(items).toHaveCount(10);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => items.count()).toBeGreaterThan(10);
});
