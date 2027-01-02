import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for BlockUI (ticket #248, rows 1, 2 and 4). jsdom has no
 * layout, so these are the only checks of mask geometry, layering and the
 * full-screen mask under a transformed ancestor.
 */
const PREFIX = "ng";

test("Ng/BlockUI: own-region mask fills the container", async ({ page }) => {
  await page.goto(storyUrl(PREFIX + "-blockui--default"));
  const container = page.locator(".u-blockui-container");
  const mask = container.locator(".u-blockui-mask");
  await expect(mask).toHaveCount(1);
  const c = await container.boundingBox();
  const m = await mask.boundingBox();
  expect(c).not.toBeNull();
  expect(m).not.toBeNull();
  expect(m!.height).toBeGreaterThan(20);
  for (const k of ["x", "y", "width", "height"] as const)
    expect(Math.abs(m![k] - c![k]), k).toBeLessThanOrEqual(2);
});

test("Ng/BlockUI: the mask is layered above the modal base on the initial block", async ({
  page,
}) => {
  await page.goto(storyUrl(PREFIX + "-blockui--default"));
  const mask = page.locator(".u-blockui-mask");
  await expect(mask).toHaveCount(1);
  await expect
    .poll(async () => Number(await mask.evaluate((el) => (el as HTMLElement).style.zIndex || 0)))
    .toBeGreaterThanOrEqual(1000);
});

test("Ng/BlockUI: the mask is layered again after toggling off and on", async ({ page }) => {
  const storyId = PREFIX + "-blockui--default";
  await page.goto(storyUrl(storyId));
  const mask = page.locator(".u-blockui-mask");
  await expect(mask).toHaveCount(1);
  const setBlocked = (blocked: boolean) =>
    page.evaluate(
      ([id, value]) => {
        const channel = (
          window as unknown as {
            __STORYBOOK_ADDONS_CHANNEL__: { emit: (event: string, payload: unknown) => void };
          }
        ).__STORYBOOK_ADDONS_CHANNEL__;
        channel.emit("updateStoryArgs", { storyId: id, updatedArgs: { blocked: value } });
      },
      [storyId, blocked] as const
    );
  await setBlocked(false);
  await expect(mask).toHaveCount(0);
  await setBlocked(true);
  await expect(mask).toHaveCount(1);
  await expect
    .poll(async () => Number(await mask.evaluate((el) => (el as HTMLElement).style.zIndex || 0)))
    .toBeGreaterThanOrEqual(1000);
});

test("Ng/BlockUI: a full-screen mask covers the viewport", async ({ page }) => {
  await page.goto(storyUrl(PREFIX + "-blockui--full-screen"));
  const mask = page.locator(".u-blockui-mask.u-blockui-mask-document");
  await expect(mask).toHaveCount(1);
  const viewport = page.viewportSize()!;
  const box = (await mask.boundingBox())!;
  expect(Math.abs(box.width - viewport.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(box.height - viewport.height)).toBeLessThanOrEqual(1);
});

test("Ng/BlockUI: a transformed ancestor does not constrain the full-screen mask (#346)", async ({
  page,
}) => {
  await page.goto(storyUrl(PREFIX + "-blockui--full-screen"));
  const mask = page.locator(".u-blockui-mask.u-blockui-mask-document");
  await expect(mask).toHaveCount(1);
  // The mask is on body, so the transform cannot become its containing block.
  await page.evaluate(() => {
    const container = document.querySelector(".u-blockui-container") as HTMLElement;
    const wrapper = document.createElement("div");
    wrapper.style.cssText = "transform: translateZ(0); width: 200px; height: 120px;";
    container.parentElement!.insertBefore(wrapper, container);
    wrapper.appendChild(container);
  });
  const viewport = page.viewportSize()!;
  const box = (await mask.boundingBox())!;
  expect(Math.abs(box.width - viewport.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(box.height - viewport.height)).toBeLessThanOrEqual(1);
});
