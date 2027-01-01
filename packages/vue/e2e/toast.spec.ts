import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/** Real-browser check of responsive breakpoints, placement, and z-index stacking (#276, rows 13 and 14). */
test("Vue/Toast Breakpoints adapts placement and maintains z-index stacking", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(storyUrl("vue-toast--breakpoints"));
  const toast = page.locator(".u-toast");
  await expect(toast.locator(".u-toast-message")).toHaveCount(1);

  const desktopBox = await toast.boundingBox();
  const desktopZ = await toast.evaluate((el) => Number(getComputedStyle(el).zIndex));
  expect(desktopBox).not.toBeNull();
  expect(desktopBox!.width).toBeLessThan(1200);
  expect(desktopZ).toBeGreaterThan(2000);

  await page.setViewportSize({ width: 640, height: 720 });
  const mobileBox = await toast.boundingBox();
  expect(mobileBox).not.toBeNull();
  expect(mobileBox!.x).toBeLessThanOrEqual(1);
  expect(mobileBox!.width).toBeGreaterThanOrEqual(638);
});

test("Vue/Toast plays its enter and leave animations", async ({ page }) => {
  await page.addInitScript(() => {
    const names: string[] = [];
    (window as unknown as { toastAnimations: string[] }).toastAnimations = names;
    document.addEventListener("animationstart", (e) => names.push(e.animationName), true);
  });
  await page.goto(storyUrl("vue-toast--breakpoints"));
  const messages = page.locator(".u-toast-message");
  await expect(messages).toHaveCount(1);
  await page.locator(".u-toast-close-button").click();
  await expect(messages).toHaveCount(0);

  const seen = await page.evaluate(
    () => (window as unknown as { toastAnimations: string[] }).toastAnimations
  );
  expect(seen).toContain("u-animate-toast-enter");
  expect(seen).toContain("u-animate-toast-leave");
});
