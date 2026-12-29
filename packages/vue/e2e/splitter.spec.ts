import { expect, test, type Locator, type Page } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Splitter (ticket #270). jsdom has no layout, so these
 * are the only checks of the panel geometry under drag, touch, RTL and keyboard.
 */
async function open(page: Page, story: string) {
  await page.goto(storyUrl(story));
  await page.locator(".u-splitter").waitFor();
}

async function sizes(page: Page, side: "width" | "height" = "width"): Promise<number[]> {
  const panels = await page.locator(".u-splitter-panel").all();
  return Promise.all(panels.map(async (panel) => (await panel.boundingBox())![side]));
}

async function center(target: Locator) {
  const box = (await target.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function drag(page: Page, dx: number) {
  const { x, y } = await center(page.locator(".u-splitter-gutter").first());
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y, { steps: 5 });
  await page.mouse.up();
}

test("Vue/Splitter: a drag past the minimum keeps the pair total", async ({ page }) => {
  await open(page, "vue-splitter--three-panels");
  const root = (await page.locator(".u-splitter").boundingBox())!;
  const before = await sizes(page);
  await drag(page, root.width * 0.4);
  const after = await sizes(page);
  expect(Math.abs(after[0] + after[1] - (before[0] + before[1]))).toBeLessThanOrEqual(1);
  expect(Math.abs(after[2] - before[2])).toBeLessThanOrEqual(1);
  // Basis is 10% - 8px (two 4px gutters per panel, as in Prime). That over-subtracts
  // 16px in total, which flex-grow hands back in equal thirds.
  expect(Math.abs(after[1] - (root.width * 0.1 - 8 + 16 / 3))).toBeLessThanOrEqual(1);
});

test("Vue/Splitter: dragging right shrinks the first panel in RTL", async ({ page }) => {
  await open(page, "vue-splitter--default");
  await page.evaluate(() => (document.documentElement.dir = "rtl"));
  const before = await sizes(page);
  await drag(page, 60);
  const after = await sizes(page);
  expect(Math.abs(after[0] - (before[0] - 60))).toBeLessThanOrEqual(1);
});

test("Vue/Splitter: ArrowDown grows the top panel", async ({ page }) => {
  await open(page, "vue-splitter--vertical");
  const before = await sizes(page, "height");
  await page.locator(".u-splitter-gutter-handle").press("ArrowDown");
  await expect
    .poll(async () => {
      const after = await sizes(page, "height");
      return after[0] > before[0] && after[1] < before[1];
    })
    .toBe(true);
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("Vue/Splitter: a touch drag resizes the panels", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "touch input is sent through CDP");
    await open(page, "vue-splitter--default");
    const before = await sizes(page);
    const { x, y } = await center(page.locator(".u-splitter-gutter"));
    const session = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", at?: number) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: at === undefined ? [] : [{ x: at, y }],
      });
    await touch("touchStart", x);
    await touch("touchMove", x + 60);
    await touch("touchEnd");
    const after = await sizes(page);
    expect(Math.abs(after[0] - (before[0] + 60))).toBeLessThanOrEqual(1);
  });
});
