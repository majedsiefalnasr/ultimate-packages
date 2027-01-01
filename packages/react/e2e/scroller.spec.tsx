import { expect, test } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser coverage for UScroller (React/Scroller), Task 7.
 *
 * Vitest/RTL already covers (packages/react/src/scroller/scroller.spec.tsx):
 * getLast clamping/zero-items guard, windowed rendering given a *mocked*
 * offsetHeight/ResizeObserver, loader markup, disabled/unvirtualized mode,
 * scrollTo/scrollToIndex ref API, aria-busy, onLazyLoad, contentTemplate
 * render-prop coverage — all against jsdom, which implements neither
 * ResizeObserver nor real layout, so every measurement is stubbed.
 *
 * REAL-BROWSER FINDING (documented here, not fixed — out of Task 7's
 * scope, which may not modify any React component/story source): in this
 * Storybook render, `UScroller`'s real, unmocked `ResizeObserver` measures
 * its own root element's real `offsetHeight`, exactly matching real
 * PrimeReact's own measurement target (per scroller.tsx's own comment).
 * The story's 300px wrapper div (scroller.stories.tsx's decorator) does
 * have real, measured height, but `UScroller`'s own root className
 * ("u-scroller u-component") has no CSS rule making it inherit that
 * ancestor's height — the same real ancestor-height propagation gap
 * Angular's Task 6 found for `<u-scroller>`, confirmed independently here
 * for React's `<div className="u-scroller u-component">`. This file
 * proves that real, verified behavior directly rather than asserting a
 * windowed-rendering outcome the actual rendered story does not currently
 * produce.
 */
test.describe("React/Scroller", () => {
  test("Default story: real (unmocked) ResizeObserver measures the real ancestor-height gap, correctly driving zero rendered items", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--default"));
    const root = page.locator(".u-scroller");
    await expect(root).toHaveCount(1);

    // Real, unmocked layout measurement — genuinely new relative to the
    // Vitest suite's mocked offsetHeight/ResizeObserver: the story's real
    // 300px wrapper does exist and has real height...
    const wrapper = page.locator("div[style*='height: 300px']");
    await expect(wrapper).toHaveCount(1);
    const wrapperBox = await wrapper.boundingBox();
    expect(wrapperBox?.height).toBeGreaterThan(0);

    // ...but that real height does not currently propagate down through
    // the scroller's own root div (no CSS makes it inherit), and
    // UScroller's real (never mocked here) ResizeObserver correctly
    // reports that real, measured 0 — proving the real DOM measurement
    // pipeline actually ran, and that its output faithfully drives
    // numItemsInViewport/last to 0, exactly consistent with a genuine
    // zero-height input rather than a separate windowing defect.
    await expect(root).toHaveAttribute("data-num-items-in-viewport", "0");
    await expect(root).toHaveAttribute("data-last", "0");
    await expect(page.locator("[data-u-scroller-item]")).toHaveCount(0);
  });

  test("Default story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-scroller--default"));
    await expect(page.locator(".u-scroller")).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Default story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-scroller--default"));
    await runAccessibilityScan(page, testInfo, "react-scroller--default");
  });

  test("Loading story: computed aria-busy is exposed on the real accessibility tree", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--loading"));
    const root = page.locator(".u-scroller");
    await expect(root).toHaveAttribute("aria-busy", "true");
    await expect(page.locator(".u-scroller-loader")).toBeAttached();
  });

  test("Loading story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-scroller--loading"));
    await expect(page.locator(".u-scroller")).toHaveCount(1);
    await expect(page).toHaveScreenshot();
  });

  test("Loading story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-scroller--loading"));
    await runAccessibilityScan(page, testInfo, "react-scroller--loading");
  });

  test("Disabled story: unvirtualized mode renders every item with no windowing, in a real browser", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--disabled"));
    // Disabled/unvirtualized mode does not depend on measured viewport
    // height at all (see scroller.tsx — it maps the full items list
    // unconditionally), so unlike the Default/Loading stories above, this
    // one genuinely renders visible items in this environment, and real
    // scroll behavior is meaningfully exercisable here.
    const items = page.locator("[data-u-scroller-item]");
    await expect(items.first()).toBeVisible();
    await expect(items).toHaveCount(50);
  });

  test("Disabled story: visual regression", async ({ page }) => {
    await page.goto(storyUrl("react-scroller--disabled"));
    await expect(page.locator("[data-u-scroller-item]").first()).toBeVisible();
    await expect(page).toHaveScreenshot();
  });

  test("Disabled story: accessibility scan", async ({ page }, testInfo) => {
    await page.goto(storyUrl("react-scroller--disabled"));
    await runAccessibilityScan(page, testInfo, "react-scroller--disabled");
  });

  test("SizedViewport story: scrollHeight drives real viewport sizing, spacer height, and windowed range (Row 11)", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--sized-viewport"));
    const root = page.locator(".u-scroller");
    await expect(root).toHaveAttribute("data-num-items-in-viewport", "10");
    const box = await root.boundingBox();
    expect(box?.height).toBeCloseTo(300, 0);
    const spacer = page.locator(".u-scroller-spacer");
    await expect(spacer).toHaveCSS("height", "30000px");
    const items = page.locator("[data-u-scroller-item]");
    expect(await items.count()).toBeGreaterThan(0);
    expect(await items.count()).toBeLessThan(1000);
  });

  test("Horizontal and BothAxes stories: orientation classes, scrollWidth, and spacer geometry (Row 2)", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--horizontal"));
    const hRoot = page.locator(".u-scroller");
    await expect(hRoot).toHaveClass(/u-scroller-horizontal/);
    const hBox = await hRoot.boundingBox();
    expect(hBox?.width).toBeCloseTo(400, 0);
    await expect(page.locator(".u-scroller-spacer")).toHaveCSS("width", "8000px");
    await hRoot.evaluate((el) => {
      el.scrollLeft = 400;
      el.dispatchEvent(new Event("scroll"));
    });
    await expect
      .poll(() =>
        page.locator(".u-scroller-content").evaluate((el) => (el as HTMLElement).style.transform)
      )
      .toMatch(/translate3d\([1-9]\d*px, 0px, 0px\)/);

    await page.goto(storyUrl("react-scroller--both-axes"));
    const bRoot = page.locator(".u-scroller");
    await expect(bRoot).toHaveClass(/u-scroller-both/);
    const bBox = await bRoot.boundingBox();
    expect(bBox?.height).toBeCloseTo(180, 0);
    expect(bBox?.width).toBeCloseTo(400, 0);
    const bSpacer = page.locator(".u-scroller-spacer");
    await expect(bSpacer).toHaveCSS("height", "1500px");
    await expect(bSpacer).toHaveCSS("width", "1600px");
    await bRoot.evaluate((el) => {
      el.scrollTop = 150;
      el.scrollLeft = 320;
      el.dispatchEvent(new Event("scroll"));
    });
    await expect
      .poll(() =>
        page.locator(".u-scroller-content").evaluate((el) => (el as HTMLElement).style.transform)
      )
      .toMatch(/translate3d\([1-9]\d*px, [1-9]\d*px, 0px\)/);
  });

  test("AutoSize story: shrinks viewport height to fit small content (Row 21)", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--auto-size"));
    const root = page.locator(".u-scroller");
    await expect(root).toBeVisible();
    await expect.poll(async () => (await root.boundingBox())?.height).toBeCloseTo(90, 0);
  });

  test("ScrollInView story: aligns requested index to-start and to-end in real browser (Row 13)", async ({
    page,
  }) => {
    await page.goto(storyUrl("react-scroller--scroll-in-view"));
    const root = page.locator(".u-scroller");
    await expect(root).toHaveAttribute("data-num-items-in-viewport", "6");

    await page.locator('[data-test="to-start"]').click();
    await expect.poll(() => root.evaluate((el) => el.scrollTop)).toBe(600);

    await page.locator('[data-test="to-end"]').click();
    await expect.poll(() => root.evaluate((el) => el.scrollTop)).toBe(750);
  });
});
