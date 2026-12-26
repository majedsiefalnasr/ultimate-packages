import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

/**
 * Real-browser coverage for UFocusTrap Row 1 (#257):
 * Tab and Shift+Tab wrap at the boundaries of a [uFocusTrap] container that
 * holds multiple focusable controls (the Image preview toolbar).
 */
test.describe("Ng/FocusTrap", () => {
  test("Image preview toolbar wraps Tab and Shift+Tab at its boundaries", async ({ page }) => {
    await page.goto(storyUrl("ng-image--with-preview"));
    await page.locator(".u-image-preview-mask").click();

    const toolbar = page.locator(".u-image-toolbar[ufocustrap]");
    await expect(toolbar).toBeVisible();
    const sentinels = toolbar.locator('[data-u-hidden-focusable="true"]');
    await expect(sentinels).toHaveCount(2);
    await expect
      .poll(() => sentinels.first().evaluate((node) => getComputedStyle(node).position))
      .toBe("absolute");

    const first = toolbar.getByRole("button", { name: "Rotate right" });
    const last = toolbar.getByRole("button", { name: "Close" });
    const trigger = page.getByRole("button", { name: "Zoom image" });

    await trigger.focus();
    await expect(trigger).toBeFocused();
    // Call DOM focus() directly because Playwright's locator.focus() fires a
    // second focus when the sentinel immediately redirects focus away, which
    // turns an outside entry into an internal Shift+Tab wrap to the last control.
    await sentinels.first().evaluate((node) => (node as HTMLElement).focus());
    await expect(first).toBeFocused();

    await last.focus();
    await expect(last).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();

    await page.keyboard.press("Shift+Tab");
    await expect(last).toBeFocused();
  });
});
