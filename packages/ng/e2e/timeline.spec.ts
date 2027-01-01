import { expect, test, type Locator } from "@playwright/test";
import { storyUrl } from "./accessibility-envelope";

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  expect(rect).not.toBeNull();
  return rect!;
}

/**
 * Real-browser geometry checks for Timeline align and connector layout (ticket #275, row 2).
 */
test("Ng/Timeline: vertical and horizontal align modes position opposite, content, and connectors", async ({
  page,
}) => {
  await page.goto(storyUrl("ng-timeline--alignments"));

  // Vertical left: opposite left of separator, content right of separator, vertical connector
  const left = page.getByTestId("tl-left");
  await expect(left).toHaveClass(/u-timeline-left/);
  const leftEvent0 = left.locator(".u-timeline-event").nth(0);
  const [lOpp, lSep, lCont, lConn] = await Promise.all([
    box(leftEvent0.locator(".u-timeline-event-opposite")),
    box(leftEvent0.locator(".u-timeline-event-separator")),
    box(leftEvent0.locator(".u-timeline-event-content")),
    box(leftEvent0.locator(".u-timeline-event-connector")),
  ]);
  expect(lOpp.x + lOpp.width).toBeLessThanOrEqual(lSep.x + 1);
  expect(lSep.x + lSep.width).toBeLessThanOrEqual(lCont.x + 1);
  expect(lConn.width).toBeGreaterThan(0);
  expect(lConn.height).toBeGreaterThan(lConn.width);
  await expect(leftEvent0.locator(".u-timeline-event-opposite")).toHaveCSS("text-align", "right");
  await expect(leftEvent0.locator(".u-timeline-event-content")).toHaveCSS("text-align", "left");

  // Vertical right: row-reverse puts content left of separator, opposite right of separator
  const right = page.getByTestId("tl-right");
  await expect(right).toHaveClass(/u-timeline-right/);
  const rightEvent0 = right.locator(".u-timeline-event").nth(0);
  const [rOpp, rSep, rCont] = await Promise.all([
    box(rightEvent0.locator(".u-timeline-event-opposite")),
    box(rightEvent0.locator(".u-timeline-event-separator")),
    box(rightEvent0.locator(".u-timeline-event-content")),
  ]);
  expect(rCont.x + rCont.width).toBeLessThanOrEqual(rSep.x + 1);
  expect(rSep.x + rSep.width).toBeLessThanOrEqual(rOpp.x + 1);
  await expect(rightEvent0.locator(".u-timeline-event-opposite")).toHaveCSS("text-align", "left");
  await expect(rightEvent0.locator(".u-timeline-event-content")).toHaveCSS("text-align", "right");

  // Vertical alternate: event 0 normal (opposite left), event 1 reversed (content left)
  const alt = page.getByTestId("tl-alternate");
  await expect(alt).toHaveClass(/u-timeline-alternate/);
  const [a0Opp, a0Cont, a1Opp, a1Cont] = await Promise.all([
    box(alt.locator(".u-timeline-event").nth(0).locator(".u-timeline-event-opposite")),
    box(alt.locator(".u-timeline-event").nth(0).locator(".u-timeline-event-content")),
    box(alt.locator(".u-timeline-event").nth(1).locator(".u-timeline-event-opposite")),
    box(alt.locator(".u-timeline-event").nth(1).locator(".u-timeline-event-content")),
  ]);
  expect(a0Opp.x).toBeLessThan(a0Cont.x);
  expect(a1Cont.x).toBeLessThan(a1Opp.x);

  // Horizontal top: opposite above separator above content, horizontal connector
  const hTop = page.getByTestId("tl-h-top");
  const hTopEvent0 = hTop.locator(".u-timeline-event").nth(0);
  const [htOpp, htSep, htCont, htConn] = await Promise.all([
    box(hTopEvent0.locator(".u-timeline-event-opposite")),
    box(hTopEvent0.locator(".u-timeline-event-separator")),
    box(hTopEvent0.locator(".u-timeline-event-content")),
    box(hTopEvent0.locator(".u-timeline-event-connector")),
  ]);
  expect(htOpp.y + htOpp.height).toBeLessThanOrEqual(htSep.y + 1);
  expect(htSep.y + htSep.height).toBeLessThanOrEqual(htCont.y + 1);
  expect(htConn.height).toBeGreaterThan(0);
  expect(htConn.width).toBeGreaterThan(htConn.height);

  // Horizontal bottom: column-reverse puts content above separator above opposite
  const hBottom = page.getByTestId("tl-h-bottom");
  const hBottomEvent0 = hBottom.locator(".u-timeline-event").nth(0);
  const [hbOpp, hbSep, hbCont] = await Promise.all([
    box(hBottomEvent0.locator(".u-timeline-event-opposite")),
    box(hBottomEvent0.locator(".u-timeline-event-separator")),
    box(hBottomEvent0.locator(".u-timeline-event-content")),
  ]);
  expect(hbCont.y + hbCont.height).toBeLessThanOrEqual(hbSep.y + 1);
  expect(hbSep.y + hbSep.height).toBeLessThanOrEqual(hbOpp.y + 1);

  // Horizontal alternate: event 0 opposite above content, event 1 content above opposite
  const hAlt = page.getByTestId("tl-h-alternate");
  const [ha0Opp, ha0Cont, ha1Opp, ha1Cont] = await Promise.all([
    box(hAlt.locator(".u-timeline-event").nth(0).locator(".u-timeline-event-opposite")),
    box(hAlt.locator(".u-timeline-event").nth(0).locator(".u-timeline-event-content")),
    box(hAlt.locator(".u-timeline-event").nth(1).locator(".u-timeline-event-opposite")),
    box(hAlt.locator(".u-timeline-event").nth(1).locator(".u-timeline-event-content")),
  ]);
  expect(ha0Opp.y).toBeLessThan(ha0Cont.y);
  expect(ha1Cont.y).toBeLessThan(ha1Opp.y);
});
