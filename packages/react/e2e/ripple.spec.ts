import { expect, test } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

test("React/Ripple: the ink is centred on the press point and clears after the animation", async ({
  page,
}) => {
  await page.goto(storyUrl("react-ripple--default"));
  const button = page.getByRole("button", { name: "Click me" });
  const ink = button.locator(".u-ink");
  await expect(button).toHaveClass(/u-ripple/);
  await expect(ink).toHaveAttribute("data-u-ink-active", "false");

  await button.click({ position: { x: 10, y: 8 } });
  // Playwright's click position starts at the padding box; the ink is placed from
  // the border box, as in Prime, so the host border is added back.
  const { left, top, size, border } = await ink.evaluate((el: HTMLElement) => ({
    left: parseFloat(el.style.left),
    top: parseFloat(el.style.top),
    size: parseFloat(el.style.width),
    border: el.parentElement!.clientLeft,
  }));
  expect(size).toBeGreaterThan(0);
  expect(Math.abs(left + size / 2 - 10 - border)).toBeLessThanOrEqual(1);
  expect(Math.abs(top + size / 2 - 8 - border)).toBeLessThanOrEqual(1);

  await expect(ink).toHaveAttribute("data-u-ink-active", "false");
  await expect(ink).not.toHaveClass(/u-ink-active/);
});
