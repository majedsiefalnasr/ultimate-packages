import { expect, test, type Locator, type Page } from "@playwright/test";
import { runAccessibilityScan, storyUrl } from "./accessibility-envelope";

/**
 * GAP-064 G3-E (Spec §8): Ultimate regression evidence for the G3-E verification stories —
 * screenshots, accessibility scans and the ADR-052 X-1 selector reach. This is regression
 * evidence only; Prime parity is measured by tooling/prime-reference (not run in CI).
 * Tables are filled per batch (Plan Tasks 5, 8, 11, 14). STORIES lists literal story ids:
 * scripts/provenance/validate-g3e-accessibility.mjs parses them. All evidence runs use --retries=0.
 */
const T = "Vue";
const TRIGGER = "#storybook-root button";

type Kind = "rest" | "click" | "fullscreen";

const STORIES: ReadonlyArray<{
  name: string;
  story: string;
  ready: string;
  kind: Kind;
  batch: string;
  trigger?: string;
}> = [
  // E-1 (Image, ImageCompare)
  {
    name: "Image Default",
    story: "vue-image--default",
    ready: ".u-image",
    kind: "rest",
    batch: "E-1",
  },
  {
    name: "Image WithPreview",
    story: "vue-image--with-preview",
    ready: ".u-image",
    kind: "rest",
    batch: "E-1",
  },
  {
    name: "ImageCompare Sized",
    story: "vue-imagecompare--sized",
    ready: ".u-image-compare",
    kind: "rest",
    batch: "E-1",
  },
  {
    name: "ImageCompare Rtl",
    story: "vue-imagecompare--rtl",
    ready: ".u-image-compare",
    kind: "rest",
    batch: "E-1",
  },
  // E-2 (Carousel, Galleria)
  {
    name: "Carousel Default",
    story: "vue-carousel--default",
    ready: ".u-carousel",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Carousel CircularWithAutoplay",
    story: "vue-carousel--circular-with-autoplay",
    ready: ".u-carousel",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Carousel Vertical",
    story: "vue-carousel--vertical",
    ready: ".u-carousel",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Carousel Rtl",
    story: "vue-carousel--rtl",
    ready: ".u-carousel",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Galleria Default",
    story: "vue-galleria--default",
    ready: ".u-galleria",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Galleria WithoutThumbnails",
    story: "vue-galleria--without-thumbnails",
    ready: ".u-galleria",
    kind: "rest",
    batch: "E-2",
  },
  {
    name: "Galleria FullScreen",
    story: "vue-galleria--full-screen",
    ready: ".u-galleria-mask",
    kind: "fullscreen",
    batch: "E-2",
  },
  // E-3 (OrderList, PickList)
  {
    name: "OrderList Default",
    story: "data-orderlist--default",
    ready: ".u-order-list",
    kind: "rest",
    batch: "E-3",
  },
  {
    name: "OrderList Controlled",
    story: "data-orderlist--controlled",
    ready: ".u-order-list",
    kind: "rest",
    batch: "E-3",
  },
  {
    name: "PickList Default",
    story: "data-picklist--default",
    ready: ".u-pick-list",
    kind: "rest",
    batch: "E-3",
  },
  {
    name: "PickList Controlled",
    story: "data-picklist--controlled",
    ready: ".u-pick-list",
    kind: "rest",
    batch: "E-3",
  },
  // E-4 (DataView, OrganizationChart)
  {
    name: "DataView Default",
    story: "data-dataview--default",
    ready: ".u-data-view",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "DataView Grid",
    story: "data-dataview--grid",
    ready: ".u-data-view",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "DataView Paginator",
    story: "data-dataview--paginator",
    ready: ".u-data-view",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "DataView Empty",
    story: "data-dataview--empty",
    ready: ".u-data-view",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "OrganizationChart default",
    story: "panel-organizationchart--default",
    ready: ".u-organization-chart",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "OrganizationChart single-selection",
    story: "panel-organizationchart--single-selection",
    ready: ".u-organization-chart",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "OrganizationChart multiple-selection",
    story: "panel-organizationchart--multiple-selection",
    ready: ".u-organization-chart",
    kind: "rest",
    batch: "E-4",
  },
  {
    name: "OrganizationChart collapsible",
    story: "panel-organizationchart--collapsible",
    ready: ".u-organization-chart",
    kind: "rest",
    batch: "E-4",
  },
];

const VISUAL: ReadonlyArray<{
  name: string;
  story: string;
  kind: Kind;
  shot: string;
  batch: string;
  trigger?: string;
}> = [
  // E-1 (Image, ImageCompare)
  {
    name: "Image Default rest",
    story: "vue-image--default",
    kind: "rest",
    shot: ".u-image",
    batch: "E-1",
  },
  {
    name: "Image WithPreview open",
    story: "vue-image--with-preview",
    kind: "click",
    shot: "page",
    batch: "E-1",
    trigger: ".u-image-preview-mask",
  },
  {
    name: "ImageCompare Sized rest",
    story: "vue-imagecompare--sized",
    kind: "rest",
    shot: ".u-image-compare",
    batch: "E-1",
  },
  {
    name: "ImageCompare Rtl rest",
    story: "vue-imagecompare--rtl",
    kind: "rest",
    shot: ".u-image-compare",
    batch: "E-1",
  },
  // E-2 (Carousel, Galleria)
  {
    name: "Carousel Default rest",
    story: "vue-carousel--default",
    kind: "rest",
    shot: ".u-carousel",
    batch: "E-2",
  },
  {
    name: "Carousel CircularWithAutoplay rest",
    story: "vue-carousel--circular-with-autoplay",
    kind: "rest",
    shot: ".u-carousel",
    batch: "E-2",
  },
  {
    name: "Carousel Vertical rest",
    story: "vue-carousel--vertical",
    kind: "rest",
    shot: ".u-carousel",
    batch: "E-2",
  },
  {
    name: "Carousel Rtl rest",
    story: "vue-carousel--rtl",
    kind: "rest",
    shot: ".u-carousel",
    batch: "E-2",
  },
  {
    name: "Galleria Default rest",
    story: "vue-galleria--default",
    kind: "rest",
    shot: ".u-galleria",
    batch: "E-2",
  },
  {
    name: "Galleria WithoutThumbnails rest",
    story: "vue-galleria--without-thumbnails",
    kind: "rest",
    shot: ".u-galleria",
    batch: "E-2",
  },
  {
    name: "Galleria FullScreen open",
    story: "vue-galleria--full-screen",
    kind: "fullscreen",
    shot: "page",
    batch: "E-2",
  },
  // E-3 (OrderList, PickList)
  {
    name: "OrderList Default rest",
    story: "data-orderlist--default",
    kind: "rest",
    shot: ".u-order-list",
    batch: "E-3",
  },
  {
    name: "OrderList Controlled rest",
    story: "data-orderlist--controlled",
    kind: "rest",
    shot: ".u-order-list",
    batch: "E-3",
  },
  {
    name: "PickList Default rest",
    story: "data-picklist--default",
    kind: "rest",
    shot: ".u-pick-list",
    batch: "E-3",
  },
  {
    name: "PickList Controlled rest",
    story: "data-picklist--controlled",
    kind: "rest",
    shot: ".u-pick-list",
    batch: "E-3",
  },
  // E-4 (DataView, OrganizationChart)
  {
    name: "DataView Default rest",
    story: "data-dataview--default",
    kind: "rest",
    shot: ".u-data-view",
    batch: "E-4",
  },
  {
    name: "DataView Grid rest",
    story: "data-dataview--grid",
    kind: "rest",
    shot: ".u-data-view",
    batch: "E-4",
  },
  {
    name: "DataView Paginator rest",
    story: "data-dataview--paginator",
    kind: "rest",
    shot: ".u-data-view",
    batch: "E-4",
  },
  {
    name: "DataView Empty rest",
    story: "data-dataview--empty",
    kind: "rest",
    shot: ".u-data-view",
    batch: "E-4",
  },
  {
    name: "OrganizationChart default rest",
    story: "panel-organizationchart--default",
    kind: "rest",
    shot: ".u-organization-chart",
    batch: "E-4",
  },
  {
    name: "OrganizationChart single-selection rest",
    story: "panel-organizationchart--single-selection",
    kind: "rest",
    shot: ".u-organization-chart",
    batch: "E-4",
  },
  {
    name: "OrganizationChart multiple-selection rest",
    story: "panel-organizationchart--multiple-selection",
    kind: "rest",
    shot: ".u-organization-chart",
    batch: "E-4",
  },
  {
    name: "OrganizationChart collapsible rest",
    story: "panel-organizationchart--collapsible",
    kind: "rest",
    shot: ".u-organization-chart",
    batch: "E-4",
  },
];

async function go(page: Page, story: string, freeze = true) {
  // G3E-4: freeze autoplay timers for the circular Carousel story (clock installed before navigation).
  // Not for accessibility scans: axe-core relies on timers and hangs on a paused clock.
  const frozen = freeze && story.includes("circular");
  if (frozen) await page.clock.install({ time: 0 });
  await page.goto(storyUrl(story));
  if (frozen) await page.clock.pauseAt(1000);
  await page.mouse.move(0, 0); // X-6: no pointer residue
}

async function nonZero(l: Locator) {
  await expect(l).toBeVisible();
  const b = await l.boundingBox();
  expect(b !== null && b.width > 0 && b.height > 0, "non-zero box").toBe(true);
}

/** Opens a state through its real trigger and waits for visibility (X-6). */
async function state(page: Page, kind: Kind, ready: string, trigger = TRIGGER) {
  if (kind === "click") {
    await page.locator(trigger).first().click();
    await page.mouse.move(0, 0);
  } else if (kind === "fullscreen") {
    await page.getByRole("button", { name: "Show" }).click();
    await page.mouse.move(0, 0);
    await expect(page.locator(".u-galleria-mask").first()).toBeVisible();
  }
  await nonZero(page.locator(ready).first());
}

for (const { name, story, ready, kind, batch, trigger } of STORIES) {
  test(`${T}/${name} G3-E ${batch} accessibility`, async ({ page }, testInfo) => {
    await go(page, story, false);
    await state(page, kind, ready, trigger);
    await runAccessibilityScan(page, testInfo, story);
  });
}

for (const v of VISUAL) {
  test(`${T}/${v.name} G3-E ${v.batch} visual`, async ({ page }) => {
    await go(page, v.story);
    const ready = v.shot === "page" ? "#storybook-root" : v.shot;
    await state(page, v.kind, v.kind === "rest" ? "#storybook-root" : ready, v.trigger);
    if (v.shot === "page") await expect(page).toHaveScreenshot();
    else await expect(page.locator(v.shot).first()).toHaveScreenshot();
  });
}

const ATTR = "data-u-style"; // the Vue core's style-element attribute
/** ADR-052 X-1: every emitted selector part must match the rendered DOM in a declared story and state. */
const REACH: ReadonlyArray<{ key: string; runs: ReadonlyArray<readonly [string, Kind, string]> }> =
  [
    {
      key: "image",
      runs: [
        ["vue-image--default", "rest", ".u-image"],
        ["vue-image--with-preview", "click", ".u-image-mask"],
      ],
    },
    {
      key: "imagecompare",
      runs: [
        ["vue-imagecompare--sized", "rest", ".u-image-compare"],
        ["vue-imagecompare--rtl", "rest", ".u-image-compare"],
      ],
    },
    {
      key: "carousel",
      runs: [
        ["vue-carousel--default", "rest", ".u-carousel"],
        ["vue-carousel--vertical", "rest", ".u-carousel"],
        ["vue-carousel--rtl", "rest", ".u-carousel"],
      ],
    },
    {
      key: "galleria",
      runs: [
        ["vue-galleria--default", "rest", ".u-galleria"],
        ["vue-galleria--without-thumbnails", "rest", ".u-galleria"],
        ["vue-galleria--full-screen", "fullscreen", ".u-galleria-mask"],
      ],
    },
    {
      key: "orderlist",
      runs: [
        ["data-orderlist--default", "rest", ".u-order-list"],
        ["data-orderlist--controlled", "rest", ".u-order-list"],
      ],
    },
    {
      key: "picklist",
      runs: [
        ["data-picklist--default", "rest", ".u-pick-list"],
        ["data-picklist--controlled", "rest", ".u-pick-list"],
      ],
    },
    {
      key: "dataview",
      runs: [
        ["data-dataview--default", "rest", ".u-data-view"],
        ["data-dataview--grid", "rest", ".u-data-view"],
        ["data-dataview--paginator", "rest", ".u-data-view"],
        ["data-dataview--empty", "rest", ".u-data-view"],
      ],
    },
    {
      key: "organizationchart",
      runs: [
        ["panel-organizationchart--default", "rest", ".u-organization-chart"],
        ["panel-organizationchart--single-selection", "rest", ".u-organization-chart"],
        ["panel-organizationchart--multiple-selection", "rest", ".u-organization-chart"],
        ["panel-organizationchart--collapsible", "rest", ".u-organization-chart"],
        ["panel-organizationchart--single-child-custom-toggle", "rest", ".u-organization-chart"],
      ],
    },
  ];
/** ADR-052 X-1 class K: emitted by a cited source under a state no story exercises. */
const K: Record<string, Record<string, string>> = {
  // E3-R1 (b): Ultimate-authored D5 rules; emission cited, state not exercised by any story.
  orderlist: {
    ".u-order-list.u-order-list-narrow .u-order-list-controls":
      "OrderList.vue:170 u-order-list-narrow (responsive && narrow, matchMedia below breakpoint) + OrderList.vue:181 cx('controls'); not canonical at 1280x720",
    '.u-order-list.u-striped .u-order-list-list [role="option"]:nth-child(2n)':
      "OrderList.vue:170 u-striped (striped) + OrderList.vue:195 cx('list') + Listbox.vue:28 role=option; no story sets striped",
  },
  picklist: {
    '.u-pick-list.u-striped .u-pick-list-list [role="option"]:nth-child(2n)':
      "PickList.vue:180 u-striped (striped) + PickList.vue:205 cx('list') + Listbox.vue:28 role=option; no story sets striped",
  },
  // D-E4-3 (a): top paginator; emitted when paginatorPosition is top/both, which no story uses.
  dataview: {
    ".u-data-view > .u-paginator:not(.u-data-view-list ~ .u-paginator):not(.u-data-view-grid ~ .u-paginator)":
      "DataView.vue:135 top u-paginator rendered when paginatorPosition !== 'bottom' (top/both); no story",
    // E4-R1 (a): K, cited emission; not evidence of visual or behavioural parity.
    ".u-data-view-grid ~ .u-paginator":
      "DataView.vue:142 grid container + DataView.vue:167 bottom Paginator (layout grid with paginator); no story combines grid and pagination",
    // E4-R1 (a): K, cited emission; not evidence of visual or behavioural parity.
    '.u-data-view > [role="status"]':
      "DataView.vue:134 span role=status (loading); no Vue loading story, and no Prime reference for Vue loading (G3E-7)",
    // GAP-124 B-2: K, cited emission; not evidence of visual or behavioural parity.
    '.u-data-view > [role="status"] svg':
      "DataView.vue:136 span role=status (loading) + DataView.vue:137 <USpinnerIcon spin aria-hidden> renders the svg; no Vue G3-E loading story (the GAP-124 fixture is not in the G3-E suites, Spec A1-1); covered by gap-124-contrast.spec.ts",
  },
};
const STATE =
  /::?(before|after|-webkit-[a-z-]+|-moz-[a-z-]+)\b|:(hover|focus-visible|focus|active|dir\([a-z]+\))/g;

for (const r of REACH) {
  test(`${T}/${r.key} selector reach G3-E reach`, async ({ page }) => {
    const hit = new Map<string, string>();
    let parts: string[] = [];
    for (const [story, kind, ready] of r.runs) {
      await go(page, story);
      await state(page, kind, ready);
      if (r.key === "image" && kind === "click") {
        const zoomOut = page.getByRole("button", { name: "Zoom out", exact: true });
        for (let step = 0; step < 6 && (await zoomOut.isEnabled()); step++) {
          await zoomOut.click();
        }
        await expect(zoomOut).toBeDisabled();
        await expect(page.locator(".u-image-toolbar > button:disabled")).toBeVisible();
      }
      if ((r.key === "carousel" || r.key === "galleria") && story.endsWith("--default")) {
        // E2-R1: navigate to the last page so the disabled Next and enabled Previous states exist.
        const root = page.locator(ready).first();
        const next = root.getByRole("button", { name: "Next", exact: true });
        for (let step = 0; step < 10 && (await next.isEnabled()); step++) {
          const before = await root.innerHTML();
          await next.click();
          // Wait for the framework to render this step before re-querying the disabled state.
          await expect.poll(() => root.innerHTML()).not.toBe(before);
        }
        await expect(next).toBeDisabled();
        await expect(root.getByRole("button", { name: "Previous", exact: true })).toBeEnabled();
      }
      await expect(page.locator(`style[${ATTR}="${r.key}"]`)).toBeAttached();
      const res = await page.evaluate(
        ([key, attr, re]) => {
          const sheet = (
            document.querySelector(`style[${attr}="${key}"]`) as HTMLStyleElement | null
          )?.sheet;
          if (!sheet) return null;
          const all: string[] = [];
          for (const rule of Array.from(sheet.cssRules) as CSSStyleRule[]) {
            if (!rule.selectorText) continue;
            let depth = 0,
              cur = "";
            for (const ch of rule.selectorText) {
              if (ch === "(") depth++;
              if (ch === ")") depth--;
              if (ch === "," && !depth) {
                all.push(cur.trim());
                cur = "";
              } else cur += ch;
            }
            all.push(cur.trim());
          }
          return all.map((s) => {
            const stripped = s.replace(new RegExp(re, "g"), "");
            return { s, stripped, n: stripped ? document.querySelectorAll(stripped).length : 0 };
          });
        },
        [r.key, ATTR, STATE.source] as const
      );
      expect(res, `structural sheet for ${r.key}`).not.toBeNull();
      for (const x of res!)
        expect(x.stripped, `selector part "${x.s}" strips to empty`).not.toBe("");
      parts = [...new Set([...parts, ...res!.map((x) => x.s)])];
      for (const x of res!) if (x.n > 0 && !hit.has(x.s)) hit.set(x.s, `${story}/${kind}`);
    }
    const unreached = parts.filter((s) => !hit.has(s) && !(K[r.key] ?? {})[s]);
    expect(unreached, "selector parts with no R evidence and no K citation").toEqual([]);
    test.info().annotations.push({
      type: "reach",
      description: `${parts.length} parts; R ${hit.size}`,
    });
  });
}
