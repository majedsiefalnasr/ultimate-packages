import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser check for ImageCompare (ticket #258, row 3). jsdom does not
 * apply `:dir()` rules, so only a browser shows which side the slider reveals.
 */
test("Ng/ImageCompare: the slider reveals from the right in RTL", async ({ page }) => {
  await page.goto(storyUrl("ng-imagecompare--rtl"));
  const slider = page.locator(".u-image-compare-slider");
  await slider.evaluate((el: HTMLInputElement) => {
    el.value = "30";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const clip = await page
    .locator(".u-image-compare > span")
    .evaluate((el) => getComputedStyle(el).clipPath);
  expect(clip).toMatch(/polygon\(.*70%.*100% 0px, 100% 100%,/);
});

test("Ng/ImageCompare: a direction change after mount mirrors the current reveal", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-imagecompare--sized"));
  const slider = page.locator(".u-image-compare-slider");
  await slider.evaluate((el: HTMLInputElement) => {
    el.value = "30";
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const root = page.locator(".u-image-compare");
  const clip = () =>
    page.locator(".u-image-compare > span").evaluate((el) => getComputedStyle(el).clipPath);
  await root.evaluate((el) => el.parentElement!.setAttribute("dir", "rtl"));
  expect(await clip()).toMatch(/polygon\(.*70%.*100% 0px, 100% 100%,/);
  await root.evaluate((el) => el.parentElement!.setAttribute("dir", "ltr"));
  expect(await clip()).toMatch(/polygon\(0px 0px, 30% 0px, 30% 100%, 0px 100%\)/);
});

test("Ng/ImageCompare: RTL pointer drag and arrow keys move the reveal from the right", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-imagecompare--rtl"));
  const slider = page.locator(".u-image-compare-slider");
  const box = (await slider.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  const dragged = Number(await slider.inputValue());
  expect(dragged).not.toBe(50);
  const clip = () =>
    page.locator(".u-image-compare > span").evaluate((el) => getComputedStyle(el).clipPath);
  expect(await clip()).toContain(`${100 - dragged}% 0px`);
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  const keyed = Number(await slider.inputValue());
  expect(Math.abs(keyed - dragged)).toBe(1);
  expect(await clip()).toContain(`${100 - keyed}% 0px`);
});

test("Ng/ImageCompare: tab order reaches the slider and its accessible name is exposed", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-imagecompare--rtl"));
  const root = page.locator(".u-image-compare");
  const slider = page.getByRole("slider", { name: "Compare images" });
  expect(await root.getAttribute("aria-label")).toBe("Compare images");
  await root.focus();
  await expect(root).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(slider).toBeFocused();
});
