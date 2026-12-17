import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser check for DataScroller (ticket #252, React rows 6 and 12).
 * jsdom has no layout, so this is the only check that inline mode scrolls the
 * content element while the header and footer stay put.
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

  const overflow = await content.evaluate((el) => ({
    scrolls: el.scrollHeight > el.clientHeight,
    client: el.clientHeight,
    scrollable: getComputedStyle(el).overflowY,
  }));
  expect(overflow.client).toBeLessThanOrEqual(250);
  expect(["auto", "scroll"]).toContain(overflow.scrollable);

  const before = (await header.boundingBox())!;
  await content.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  const after = (await header.boundingBox())!;
  expect(after.y).toBe(before.y);
  expect(await root.evaluate((el) => el.scrollTop)).toBe(0);
  const c = (await content.boundingBox())!;
  const f = (await footer.boundingBox())!;
  expect(f.y).toBeGreaterThanOrEqual(c.y + c.height - 1);
});
