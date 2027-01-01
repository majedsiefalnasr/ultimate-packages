import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

test("Vue/Fluid: descendant controls fill the wrapper and outside controls stay normal", async ({
  page,
}) => {
  await page.goto(storyUrl("vue-fluid--default"));

  const root = page.locator(".u-fluid");
  const input = page.getByRole("textbox", { name: "Inside fluid wrapper" });
  const button = page.getByRole("button", { name: "Inside fluid wrapper" });
  const outside = page.getByRole("textbox", { name: "Outside fluid wrapper" });

  await expect(input).toHaveClass(/u-inputtext-fluid/);
  await expect(button).toHaveClass(/u-button-fluid/);
  await expect(outside).not.toHaveClass(/u-inputtext-fluid/);

  const rootBox = (await root.boundingBox())!;
  const inputBox = (await input.boundingBox())!;
  const buttonBox = (await button.boundingBox())!;
  expect(Math.abs(inputBox.width - rootBox.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(buttonBox.width - rootBox.width)).toBeLessThanOrEqual(1);

  const outsideWidth = await outside.evaluate((element) => getComputedStyle(element).width);
  expect(parseFloat(outsideWidth)).toBeLessThan(rootBox.width);
});
