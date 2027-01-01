import { expect, test } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * Real-browser checks for Editor (ticket #255, ADR-110).
 * Verifies lazy Tiptap 3 mounting, toolbar/textbox roles, inline URL input bar
 * (no window.prompt), readOnly state, and axe accessibility scans.
 */
const PREFIX = "ng";

test("Ng/Editor basic: mounts toolbar and textbox and applies formatting", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--basic`));
  const toolbar = page.locator('[role="toolbar"]');
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(toolbar).toHaveCount(1);
  await expect(textbox).toHaveCount(1);
  await expect(textbox).toHaveAttribute("aria-multiline", "true");

  await textbox.click();
  await page.keyboard.type("Hello Ultimate");
  await expect(textbox).toContainText("Hello Ultimate");
});

test("Ng/Editor basic: inline URL bar rejects javascript: and applies https:", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--basic`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveCount(1);

  await textbox.click();
  await page.keyboard.type("Link text");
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

test("Ng/Editor readOnly: sets aria-readonly", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--read-only`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveAttribute("aria-readonly", "true");
});

for (const story of ["basic", "read-only", "custom-header"] as const) {
  test(`Ng/Editor ${story}: accessibility scan`, async ({ page }, testInfo) => {
    await page.goto(storyUrl(`${PREFIX}-editor--${story}`));
    await expect(page.locator(".ProseMirror")).toHaveCount(1);
    await runAccessibilityScan(page, testInfo, `${PREFIX}-editor--${story}`);
  });
}

const openBasic = async (page: import("@playwright/test").Page) => {
  await page.goto(storyUrl(`${PREFIX}-editor--basic`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveCount(1);
  await textbox.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Delete");
  await page.keyboard.type("Sample");
  await page.keyboard.press("ControlOrMeta+a");
  return textbox;
};

test("Ng/Editor toolbar: applies formatting and clears it", async ({ page }) => {
  const textbox = await openBasic(page);
  const button = (label: string) => page.locator(`button[aria-label="${label}"]`);

  await button("Bold").click();
  await expect(textbox.locator("strong")).toHaveText("Sample");
  await expect(button("Bold")).toHaveAttribute("aria-pressed", "true");

  await page.locator('select[aria-label="Heading level"]').selectOption("1");
  await expect(textbox.locator("h1")).toHaveCount(1);

  await button("Align center").click();
  await expect(textbox.locator("h1")).toHaveCSS("text-align", "center");

  await button("Clear formatting").click();
  await expect(textbox.locator("h1, strong")).toHaveCount(0);

  await button("Bullet list").click();
  // Select-all includes the trailing paragraph, so only the first item is asserted.
  await expect(textbox.locator("ul li").first()).toHaveText("Sample");
  await button("Bullet list").click();

  await textbox.getByText("Sample").click();
  await button("Code block").click();
  await expect(textbox.locator("pre").first()).toContainText("Sample");
});

test("Ng/Editor showHeader=false: renders no toolbar", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--no-header`));
  await expect(page.locator(".ProseMirror")).toHaveCount(1);
  await expect(page.locator('[role="toolbar"]')).toHaveCount(0);
});

test("Ng/Editor readOnly: prevents edits", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--read-only`));
  const textbox = page.locator('.ProseMirror[role="textbox"]');
  await expect(textbox).toHaveAttribute("contenteditable", "false");
  const before = await textbox.innerHTML();
  await textbox.click();
  await page.keyboard.type("nope");
  expect(await textbox.innerHTML()).toBe(before);
});

test("Ng/Editor paste: hostile HTML stays inert", async ({ page }) => {
  const textbox = await openBasic(page);
  await textbox.evaluate((element) => {
    const data = new DataTransfer();
    data.setData(
      "text/html",
      '<p>pasted<img src="x" onerror="window.__pwned=1"><a href="javascript:window.__pwned=1">l</a></p><script>window.__pwned=1</script>' +
        `<p class='a" onclick="window.__pwned=1'>p</p><a href='https://x.example/" onmouseover="window.__pwned=1'>h</a><pre><code class='language-x" onload="window.__pwned=1'>c</code></pre>`
    );
    const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
    // Firefox empties `clipboardData` passed to the constructor, so define it directly.
    Object.defineProperty(event, "clipboardData", { value: data });
    element.dispatchEvent(event);
  });
  await expect(textbox).toContainText("pasted");
  await expect(textbox.locator('script, [onerror], a[href^="javascript:"]')).toHaveCount(0);
  expect(await page.evaluate(() => (window as { __pwned?: number }).__pwned)).toBeUndefined();
});

test("Ng/Editor setContent: hostile HTML stays inert through getHTML()", async ({ page }) => {
  await page.goto(storyUrl(`${PREFIX}-editor--hostile-content`));
  const output = page.getByTestId("editor-html");
  await expect(output).toContainText("hostile");
  const live = await output.evaluate((element) => {
    const parsed = new DOMParser().parseFromString(element.textContent ?? "", "text/html");
    return parsed.querySelectorAll(
      'script, [onerror], [onclick], [onmouseover], [onload], a[href^="javascript:"]'
    ).length;
  });
  expect(live).toBe(0);
  await expect(
    page
      .getByRole("textbox")
      .locator('script, [onerror], [onclick], [onmouseover], [onload], a[href^="javascript:"]')
  ).toHaveCount(0);
  expect(await page.evaluate(() => (window as { __pwned?: number }).__pwned)).toBeUndefined();
});
