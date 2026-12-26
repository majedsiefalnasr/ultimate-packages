import { expect, test } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Editor (ticket #255, ADR-110).
 * Verifies lazy Tiptap 3 mounting, toolbar/textbox roles, inline URL input bar
 * (no window.prompt), readOnly state, and axe accessibility scans.
 */
const PREFIX = "react";

test("React/Editor basic: mounts toolbar and textbox and accepts input", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--basic`));
  const toolbar = page.locator('[role="toolbar"]');
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(toolbar).toHaveCount(1);
  await expect(textbox).toHaveCount(1);
  await expect(textbox).toHaveAttribute("aria-multiline", "true");

  await textbox.click();
  await page.keyboard.type("!");
  await expect(textbox).toContainText("Ultimate");
});

test("React/Editor basic: inline URL bar rejects javascript: and applies https:", async ({
  page,
}) => {
  await page.goto(storyUrl(`${PREFIX}-editor--basic`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveCount(1);

  await textbox.click();
  await page.keyboard.press("ControlOrMeta+a");

  await page.locator('button[aria-label="Link"]').click();
  const input = page.locator('input[aria-label="Link URL"]');
  await expect(input).toBeVisible();

  await input.fill("javascript:alert(1)");
  await page.locator('button[aria-label="Apply URL"]').click();
  await expect(page.locator('[role="alert"]')).toBeVisible();

  await input.fill("https://example.com");
  await page.locator('button[aria-label="Apply URL"]').click();
  await expect(textbox.locator('a[href="https://example.com"]')).toHaveCount(1);
});

test("React/Editor readOnly: sets aria-readonly", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--read-only`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveAttribute("aria-readonly", "true");
});

for (const story of ["basic", "read-only", "custom-header"] as const) {
  test(`React/Editor ${story}: accessibility scan`, async ({ page }, testInfo) => {
    await page.goto(storyUrl(`${PREFIX}-editor--${story}`));
    await expect(page.locator(".ProseMirror")).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, `${PREFIX}-editor--${story}`);
  });
}
