import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Divider (ticket #254, rows 3, 4 and 8). jsdom has no
 * layout, so these are the only checks of the rule style, the label position
 * and the label centering over the rule.
 */
test("React/Divider: type renders solid, dashed and dotted rules", async ({ page }) => {
  await page.goto(storyUrl("react-divider--types"));
  for (const type of ["solid", "dashed", "dotted"]) {
    const root = page.locator(`.u-divider-${type}`);
    await expect(root).toHaveCount(1);
    const style = await root.evaluate((el) => getComputedStyle(el, "::before").borderTopStyle);
    expect(style).toBe(type);
  }
});

test("React/Divider: horizontal align positions the label and the rule spans the row", async ({
  page,
}) => {
  await page.goto(storyUrl("react-divider--align-horizontal"));
  const roots = page.locator(".u-divider");
  await expect(roots).toHaveCount(3);
  const row = (await roots.nth(0).boundingBox())!;
  const centers: number[] = [];
  for (let i = 0; i < 3; i++) {
    const content = (await roots.nth(i).locator(".u-divider-content").boundingBox())!;
    centers.push(content.x + content.width / 2);
  }
  expect(centers[0]).toBeLessThan(row.x + row.width * 0.25);
  expect(Math.abs(centers[1] - (row.x + row.width / 2))).toBeLessThanOrEqual(2);
  expect(centers[2]).toBeGreaterThan(row.x + row.width * 0.75);
  const rule = await roots.nth(1).evaluate((el) => getComputedStyle(el, "::before").width);
  expect(Math.abs(parseFloat(rule) - row.width)).toBeLessThanOrEqual(1);
});

test("React/Divider: vertical align positions the label top, center and bottom", async ({
  page,
}) => {
  await page.goto(storyUrl("react-divider--align-vertical"));
  const roots = page.locator(".u-divider");
  await expect(roots).toHaveCount(3);
  const box = (await roots.nth(0).boundingBox())!;
  const ys: number[] = [];
  for (let i = 0; i < 3; i++) {
    const content = (await roots.nth(i).locator(".u-divider-content").boundingBox())!;
    ys.push(content.y + content.height / 2);
  }
  expect(ys[0]).toBeLessThan(box.y + box.height * 0.25);
  expect(Math.abs(ys[1] - (box.y + box.height / 2))).toBeLessThanOrEqual(2);
  expect(ys[2]).toBeGreaterThan(box.y + box.height * 0.75);
});

test("React/Divider: the default label is centered over the rule", async ({ page }) => {
  await page.goto(storyUrl("react-divider--with-content"));
  const root = page.locator(".u-divider");
  const r = (await root.boundingBox())!;
  const c = (await root.locator(".u-divider-content").boundingBox())!;
  expect(Math.abs(c.x + c.width / 2 - (r.x + r.width / 2))).toBeLessThanOrEqual(2);
  expect(Math.abs(c.y + c.height / 2 - (r.y + r.height / 2))).toBeLessThanOrEqual(2);
});

test("React/Divider: the separator role and orientation are exposed, and a vertical rule takes the type", async ({
  page,
}) => {
  await page.goto(storyUrl("react-divider--align-vertical"));
  const roots = page.locator(".u-divider");
  await expect(roots.first()).toHaveAttribute("role", "separator");
  await expect(roots.first()).toHaveAttribute("aria-orientation", "vertical");
  await roots.first().evaluate((el) => el.classList.add("u-divider-dotted"));
  const style = await roots
    .first()
    .evaluate((el) => getComputedStyle(el, "::before").borderInlineStartStyle);
  expect(style).toBe("dotted");
});
