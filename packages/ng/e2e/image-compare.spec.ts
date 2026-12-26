import { expect, test } from "@playwright/test";
import { imageCompareChecks } from "../../../scripts/e2e/image-compare-checks";
import { storyUrl } from "./accessibility-envelope";

imageCompareChecks("Ng", "ng-imagecompare", storyUrl);

test("Ng/ImageCompare: tab order reaches the slider and its accessible name is exposed", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-imagecompare--rtl"));
  const root = page.locator(".u-image-compare");
  const slider = page.getByRole("slider", { name: "Compare images" });
  expect(await root.getAttribute("aria-label")).toBe("Compare images");
  await root.focus();
  await expect(root).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(slider).toBeFocused();
});
