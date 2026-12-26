import { expect, test, type Page } from "@playwright/test";

export function imageCompareChecks(
  framework: string,
  storyPrefix: string,
  storyUrl: (id: string) => string
) {
  /**
   * Real-browser check for ImageCompare (ticket #258, row 3). jsdom does not
   * apply `:dir()` rules, so only a browser shows which side the slider reveals.
   */
  const sliderFor = (page: Page) => page.locator(".u-image-compare-slider");
  const readClip = (page: Page) =>
    page.locator(".u-image-compare > span").evaluate((el) => getComputedStyle(el).clipPath);

  async function setReveal(page: Page) {
    await sliderFor(page).evaluate((el: HTMLInputElement) => {
      el.value = "30";
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  test(`${framework}/ImageCompare: the slider reveals from the right in RTL`, async ({ page }) => {
    await page.goto(storyUrl(`${storyPrefix}--rtl`));
    expect(await readClip(page)).toBe("polygon(50% 0px, 100% 0px, 100% 100%, 50% 100%)");
    await setReveal(page);
    const clip = await readClip(page);
    expect(clip).toMatch(/polygon\(.*70%.*100% 0px, 100% 100%,/);
  });

  test(`${framework}/ImageCompare: a direction change after mount mirrors the current reveal`, async ({
    page,
  }) => {
    await page.goto(storyUrl(`${storyPrefix}--sized`));
    await setReveal(page);
    const root = page.locator(".u-image-compare");
    const clip = () => readClip(page);
    await root.evaluate((el) => el.parentElement!.setAttribute("dir", "rtl"));
    expect(await clip()).toMatch(/polygon\(.*70%.*100% 0px, 100% 100%,/);
    await root.evaluate((el) => el.parentElement!.setAttribute("dir", "ltr"));
    expect(await clip()).toMatch(/polygon\(0px 0px, 30% 0px, 30% 100%, 0px 100%\)/);
  });

  for (const direction of ["ltr", "rtl"] as const) {
    test(`${framework}/ImageCompare: ${direction.toUpperCase()} pointer drag and arrow keys move the reveal`, async ({
      page,
    }) => {
      await page.goto(storyUrl(`${storyPrefix}--${direction === "rtl" ? "rtl" : "sized"}`));
      const slider = sliderFor(page);
      const box = (await slider.boundingBox())!;
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 5 });
      await page.mouse.up();
      const dragged = Number(await slider.inputValue());
      expect(dragged).not.toBe(50);
      const edge = (value: number) => (direction === "rtl" ? 100 - value : value);
      expect(await readClip(page)).toContain(`${edge(dragged)}% 0px`);
      await slider.focus();
      await page.keyboard.press("ArrowRight");
      const keyed = Number(await slider.inputValue());
      expect(Math.abs(keyed - dragged)).toBe(1);
      expect(await readClip(page)).toContain(`${edge(keyed)}% 0px`);
    });
  }
}
