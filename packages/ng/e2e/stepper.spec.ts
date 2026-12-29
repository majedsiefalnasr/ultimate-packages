import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

test("Ng/Stepper draws a visible connector between each pair of horizontal headers", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-stepper--default"));
  const tabs = page.getByRole("tab");
  const connectors = page.locator(".u-step-list .u-stepper-separator");
  await expect(tabs).toHaveCount(3);
  await expect(connectors).toHaveCount(2);
  for (const i of [0, 1]) {
    await expect(connectors.nth(i)).toBeVisible();
    const left = await tabs.nth(i).boundingBox();
    const line = await connectors.nth(i).boundingBox();
    const right = await tabs.nth(i + 1).boundingBox();
    expect(line!.x).toBeGreaterThanOrEqual(left!.x + left!.width);
    expect(line!.x + line!.width).toBeLessThanOrEqual(right!.x);
    expect(line!.y).toBeGreaterThan(left!.y);
    expect(line!.y + line!.height).toBeLessThan(left!.y + left!.height);
  }
});

/** Real-browser check of focus and keyboard activation (#271, rows 8 and 10). */
test.describe("Ng/Stepper keyboard and vertical layout", () => {
  for (const [name, story] of [
    ["horizontal", "ng-stepper--default"],
    ["vertical", "ng-stepper--vertical"],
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
