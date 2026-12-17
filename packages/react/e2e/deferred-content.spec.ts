import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for DeferredContent (ticket #253, React row 2). jsdom has
 * no layout, so these check Prime's trigger rule against real geometry.
 */
test("React/DeferredContent: loads on window scroll once the root reaches the viewport", async ({
  page,
}) => {
  await page.goto(storyUrl("react-deferredcontent--default"));
  await expect(page.getByText("Scroll down")).toBeVisible();
  await expect(page.getByText("I load once scrolled into view")).toHaveCount(0);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.getByText("I load once scrolled into view")).toBeVisible();
});

test("React/DeferredContent: a root already above the viewport loads on the first scroll", async ({
  page,
}) => {
  await page.goto(storyUrl("react-deferredcontent--above-viewport"));
  await expect(page.getByTestId("deferred-body")).toBeVisible();
});

test("React/DeferredContent: a scroll inside a nested scroller does not trigger the load", async ({
  page,
}) => {
  await page.goto(storyUrl("react-deferredcontent--in-nested-scroller"));
  const scroller = page.getByTestId("nested-scroller");
  await scroller.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect.poll(() => scroller.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await expect(page.getByTestId("deferred-body")).toHaveCount(0);
});
