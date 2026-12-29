import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser layout check for GAP-077: jsdom has no layout, so only a real
 * browser shows that each separator sits between two step headers on the
 * same row. No screenshots are taken.
 */
test.describe("Vue/Stepper horizontal separators (GAP-077)", () => {
  test("each separator lies between consecutive step headers on one row", async ({ page }) => {
    await page.goto(storyUrl("vue-stepper--default"));
    const headers = page.locator(".u-step-list .u-step-header");
    const separators = page.locator(".u-step-list .u-stepper-separator");
    await expect(headers.first()).toBeVisible();
    const headerCount = await headers.count();
    expect(headerCount).toBeGreaterThan(1);
    await expect(separators).toHaveCount(headerCount - 1);

    for (let i = 0; i < headerCount - 1; i++) {
      const left = await headers.nth(i).boundingBox();
      const sep = await separators.nth(i).boundingBox();
      const right = await headers.nth(i + 1).boundingBox();
      expect(left && sep && right).toBeTruthy();
      expect(sep!.width).toBeGreaterThan(0);
      expect(sep!.x).toBeGreaterThanOrEqual(left!.x + left!.width);
      expect(sep!.x + sep!.width).toBeLessThanOrEqual(right!.x);
      const sepMid = sep!.y + sep!.height / 2;
      expect(sepMid).toBeGreaterThan(left!.y);
      expect(sepMid).toBeLessThan(left!.y + left!.height);
    }
  });
});

/** Real-browser check of focus and keyboard activation (#271, rows 8 and 10). */
test.describe("Vue/Stepper keyboard and vertical layout", () => {
  for (const [name, story] of [
    ["horizontal", "vue-stepper--default"],
    ["vertical", "vue-stepper--vertical"],
  ]) {
    test(`${name}: Tab moves between headers, Enter and Space activate`, async ({
      page,
      browserName,
    }) => {
      await page.goto(storyUrl(story!));
      const tabs = page.getByRole("tab");
      await expect(tabs).toHaveCount(3);
      // WebKit only Tabs to buttons with Alt held, its platform default.
      const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";

      // A final hidden state alone also passes when there is no transition.
      const animations = await page.getByRole("tablist").evaluateHandle((root) => {
        const names: string[] = [];
        root.addEventListener("animationstart", (event) => {
          if ((event.target as Element).getAttribute("role") === "tabpanel") {
            names.push((event as AnimationEvent).animationName);
          }
        });
        return names;
      });
      await tabs.nth(0).focus();
      // Vertical content sits between the headers in the DOM; it has nothing focusable.
      await page.keyboard.press(tab);
      await expect(tabs.nth(1)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(tabs.nth(1)).toBeFocused();
      await expect(page.locator('[role="tabpanel"]:visible')).toHaveCount(1);
      const second = await tabs.nth(1).getAttribute("aria-controls");
      await expect(page.locator(`[id="${second}"]`)).toBeVisible();

      await page.keyboard.press(tab);
      await expect(tabs.nth(2)).toBeFocused();
      await page.keyboard.press("Space");
      const third = await tabs.nth(2).getAttribute("aria-controls");
      await expect(page.locator(`[id="${third}"]`)).toBeVisible();
      await expect(page.locator(`[id="${second}"]`)).toBeHidden();
      await expect(tabs.nth(2)).toBeFocused();
      if (name === "vertical") {
        await expect
          .poll(() => animations.jsonValue())
          .toEqual(
            expect.arrayContaining([
              "u-animate-collapsible-expand",
              "u-animate-collapsible-collapse",
            ])
          );
      } else {
        expect(await animations.jsonValue()).toEqual([]);
      }
    });
  }
});
