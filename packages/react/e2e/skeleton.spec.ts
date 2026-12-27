import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser check for Skeleton (ticket #269, row 15): jsdom does not resolve
 * the theme variables, so this is the only check that React paints the Aura
 * `skeleton.*` tokens rather than fixed colors.
 */
test("React/Skeleton: the Aura skeleton tokens style the root", async ({ page }) => {
  await page.goto(storyUrl("react-skeleton--default"));
  const root = page.locator(".u-skeleton");
  await expect(root).toBeVisible();
  const style = await root.evaluate((el) => {
    const computed = getComputedStyle(el);
    const probe = document.createElement("div");
    probe.style.background = "var(--u-skeleton-background)";
    probe.style.borderRadius = "var(--u-skeleton-border-radius)";
    el.after(probe);
    const token = getComputedStyle(probe);
    return {
      background: computed.backgroundColor,
      radius: computed.borderRadius,
      tokenBackground: token.backgroundColor,
      tokenRadius: token.borderRadius,
      wave: getComputedStyle(el, "::after").animationName,
    };
  });
  expect(style.tokenBackground).not.toBe("rgba(0, 0, 0, 0)");
  expect(style.background).toBe(style.tokenBackground);
  expect(style.radius).toBe(style.tokenRadius);
  expect(style.wave).toBe("u-skeleton-animation");
});
