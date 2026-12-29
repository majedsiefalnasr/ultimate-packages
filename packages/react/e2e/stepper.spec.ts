import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/** Real-browser check of focus and keyboard activation (#271, rows 8, 10 and 14). */
test.describe("React/Stepper keyboard and vertical layout", () => {
  for (const [name, story] of [
    ["horizontal", "react-stepper--default"],
    ["vertical", "react-stepper--vertical"],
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

  test("headerPosition places the title around the number", async ({ page, browserName }) => {
    await page.goto(storyUrl("react-stepper--header-positions"));
    const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";
    for (const position of ["top", "right", "bottom", "left"]) {
      const stepper = page
        .locator(".u-stepper")
        .filter({ has: page.locator(`.u-stepper-header-${position}`) });
      const header = stepper.locator(`.u-stepper-header-${position}`).first();
      const firstTab = header.getByRole("tab");
      const secondTab = stepper.locator(`.u-stepper-header-${position}`).nth(1).getByRole("tab");
      await firstTab.focus();
      await page.keyboard.press(tab);
      await expect(secondTab).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(secondTab).toBeFocused();
      await expect(
        page.locator(`[id="${await secondTab.getAttribute("aria-controls")}"]`)
      ).toBeVisible();
      const number = (await header.locator(".u-step-number").boundingBox())!;
      const title = (await header.locator(".u-step-title").boundingBox())!;
      if (position === "top") expect(title.y + title.height).toBeLessThanOrEqual(number.y);
      if (position === "bottom") expect(title.y).toBeGreaterThanOrEqual(number.y + number.height);
      if (position === "right") expect(title.x).toBeGreaterThanOrEqual(number.x + number.width);
      if (position === "left") expect(title.x + title.width).toBeLessThanOrEqual(number.x);
    }
  });
});
