import { expect, test, type Page } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

async function open(page: Page, story: string) {
  await page.goto(storyUrl(`vue-scrollpanel--${story}`));
  const bars = page.getByRole("scrollbar", { includeHidden: true });
  await expect(bars).toHaveCount(2);
  return bars;
}

/** The computed value of `property` when set to `var(<variable>)` on a probe element. */
function resolved(page: Page, variable: string, property: string): Promise<string> {
  return page.evaluate(
    ([v, p]) => {
      const probe = document.createElement("div");
      probe.style.outlineStyle = "solid";
      probe.style.setProperty(p, `var(${v})`);
      document.body.appendChild(probe);
      const value = getComputedStyle(probe).getPropertyValue(p);
      probe.remove();
      return value;
    },
    [variable, property] as const
  );
}

test("Vue/ScrollPanel: both scrollbars' aria-controls resolve to the content element", async ({
  page,
}) => {
  const bars = await open(page, "default");
  const content = page.locator(".u-scroll-panel-content");
  const id = await content.getAttribute("id");
  expect(id).toBeTruthy();
  await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  for (const bar of await bars.all()) await expect(bar).toHaveAttribute("aria-controls", id!);
});

test("Vue/ScrollPanel: a focused scrollbar shows the token focus ring", async ({ page }) => {
  await open(page, "max-height");
  const bar = page.locator(".u-scroll-panel-bar-y");
  await bar.focus();
  await expect(bar).toHaveCSS("opacity", "1");
  for (const [property, token] of [
    ["outline-width", "width"],
    ["outline-style", "style"],
    ["outline-color", "color"],
    ["outline-offset", "offset"],
  ]) {
    const variable = `--u-scrollpanel-bar-focus-ring-${token}`;
    await expect(bar).toHaveCSS(property, await resolved(page, variable, property));
  }
  await expect(bar).toHaveCSS("outline-style", "solid");
  await expect(bar).not.toHaveCSS("outline-width", "0px");
});

test("Vue/ScrollPanel: a consumer class loaded first overrides the host display", async ({
  page,
}) => {
  await open(page, "default");
  const root = page.locator(".u-scroll-panel");
  await expect(root).toHaveCSS("display", "block");
  await root.evaluate((el) => {
    const consumer = document.createElement("style");
    consumer.textContent = ".consumer-panel{display:flex}";
    document.head.prepend(consumer);
    el.classList.add("consumer-panel");
  });
  await expect(root).toHaveCSS("display", "flex");
});

test("Vue/ScrollPanel: a max-height panel sizes its viewport and scrolls", async ({ page }) => {
  await open(page, "max-height");
  const root = page.locator(".u-scroll-panel");
  await expect.poll(async () => (await root.boundingBox())!.height).toBeGreaterThan(100);
  expect((await root.boundingBox())!.height).toBeLessThanOrEqual(152);
  const content = page.locator(".u-scroll-panel-content");
  expect(await content.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  const bar = page.locator(".u-scroll-panel-bar-y");
  await expect(bar).not.toHaveClass(/u-scroll-panel-bar-hidden/);
  await expect(bar).toHaveCSS("opacity", "0");
  await content.hover();
  await expect(bar).toHaveCSS("opacity", "1");
});

test("Vue/ScrollPanel: pass-through overrides bar attributes and unstyled adds no state classes", async ({
  page,
}) => {
  const bars = await open(page, "pass-through");
  const barX = bars.first();
  await expect(barX).toHaveAttribute("aria-label", "Horizontal");
  await expect(barX).toHaveAttribute("tabindex", "-1");
  for (const bar of await bars.all()) {
    await expect(bar).toHaveAttribute("data-p-scrollpanel-hidden", "true");
    await bar.dispatchEvent("mousedown");
    await expect(bar).toHaveAttribute("data-p-scrollpanel-grabbed", "true");
    for (const name of ["hidden", "grabbed"])
      await expect(bar).not.toHaveClass(new RegExp(`u-scroll-panel-bar-${name}`));
    await bar.dispatchEvent("mouseup");
  }
});
