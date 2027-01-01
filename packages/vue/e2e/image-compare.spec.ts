import { expect, test } from "@playwright/test";
import { imageCompareChecks } from "../../../scripts/e2e/image-compare-checks";
import { storyUrl } from "./accessibility-envelope";

imageCompareChecks("Vue", "vue-imagecompare", storyUrl);

test("Vue/ImageCompare: tab order is root then slider and naming stays on the root", async ({
  page,
}) => {
  await page.goto(storyUrl("vue-imagecompare--rtl"));
  const root = page.locator(".u-image-compare");
  const slider = page.getByRole("slider");
  expect(await root.getAttribute("aria-label")).toBe("Compare images");
  await root.focus();
  await expect(root).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(slider).toBeFocused();
  await expect(slider).toHaveAccessibleName("");
});
