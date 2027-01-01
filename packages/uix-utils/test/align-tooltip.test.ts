import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { alignTooltip, type TooltipSide } from "../src/dom";

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const VIEWPORT = { width: 400, height: 300 };

function rectOf({ left, top, width, height }: Box): DOMRect {
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({}),
  };
}

/** A target with a fixed box, and a tooltip whose box follows its inline left/top from `origin`. */
function setup(target: Box, size = { width: 100, height: 20 }, origin = { left: 0, top: 0 }) {
  const targetEl = document.createElement("button");
  targetEl.getBoundingClientRect = () => rectOf(target);

  const arrow = document.createElement("div");
  const tooltip = document.createElement("div");
  tooltip.appendChild(arrow);
  tooltip.getBoundingClientRect = () =>
    rectOf({
      left: origin.left + parseFloat(tooltip.style.left || "0"),
      top: origin.top + parseFloat(tooltip.style.top || "0"),
      ...size,
    });

  document.body.append(targetEl, tooltip);
  return { targetEl, tooltip, arrow };
}

describe("alignTooltip", () => {
  beforeEach(() => {
    vi.stubGlobal("innerWidth", VIEWPORT.width);
    vi.stubGlobal("innerHeight", VIEWPORT.height);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  const centered: Box = { left: 180, top: 140, width: 40, height: 20 };

  it.each<[TooltipSide, string, string]>([
    ["right", "220px", "140px"],
    ["left", "80px", "140px"],
    ["top", "150px", "120px"],
    ["bottom", "150px", "160px"],
  ])("places the tooltip on the %s side when it fits", (side, left, top) => {
    const { targetEl, tooltip } = setup(centered);

    expect(alignTooltip(tooltip, targetEl, side)).toBe(side);
    expect(tooltip.style.left).toBe(left);
    expect(tooltip.style.top).toBe(top);
  });

  it.each<[TooltipSide, TooltipSide, Box]>([
    ["right", "left", { left: 350, top: 140, width: 40, height: 20 }],
    ["left", "right", { left: 10, top: 140, width: 40, height: 20 }],
    ["top", "bottom", { left: 180, top: 5, width: 40, height: 20 }],
    ["bottom", "top", { left: 180, top: 275, width: 40, height: 20 }],
  ])("flips %s to %s when the first side leaves the viewport", (side, expected, box) => {
    const { targetEl, tooltip } = setup(box);

    expect(alignTooltip(tooltip, targetEl, side)).toBe(expected);
  });

  it("tries the perpendicular sides when neither side of the axis fits", () => {
    const { targetEl, tooltip } = setup({ left: 50, top: 140, width: 300, height: 20 });

    expect(alignTooltip(tooltip, targetEl, "right")).toBe("top");
  });

  it("returns to the requested side when no side fits", () => {
    const { targetEl, tooltip } = setup(centered, { width: 900, height: 900 });

    expect(alignTooltip(tooltip, targetEl, "left")).toBe("left");
  });

  it("keeps a top tooltip inside the viewport and its arrow on the target", () => {
    const { targetEl, tooltip, arrow } = setup({ left: 0, top: 140, width: 40, height: 20 });

    expect(alignTooltip(tooltip, targetEl, "top", { arrow })).toBe("top");
    expect(tooltip.style.left).toBe("0px");
    expect(arrow.style.left).toBe("20px");
    expect(arrow.style.bottom).toBe("0px");
    expect(arrow.style.top).toBe("");
  });

  it("puts the arrow on the edge facing the target", () => {
    const { targetEl, tooltip, arrow } = setup(centered);

    alignTooltip(tooltip, targetEl, "right", { arrow });
    expect([arrow.style.top, arrow.style.left, arrow.style.right]).toEqual(["50%", "0px", ""]);

    alignTooltip(tooltip, targetEl, "left", { arrow });
    expect([arrow.style.top, arrow.style.left, arrow.style.right]).toEqual(["50%", "", "0px"]);
  });

  it("reports each tried side before measuring, so side padding is included", () => {
    const { targetEl, tooltip } = setup({ left: 350, top: 140, width: 40, height: 20 });
    const sides: TooltipSide[] = [];

    alignTooltip(tooltip, targetEl, "right", { onSide: (side) => sides.push(side) });

    expect(sides).toEqual(["right", "left"]);
  });

  it("adds the offsets to the computed position", () => {
    const { targetEl, tooltip } = setup(centered);

    alignTooltip(tooltip, targetEl, "right", { offsetTop: 7, offsetLeft: -3 });

    expect(tooltip.style.left).toBe("217px");
    expect(tooltip.style.top).toBe("147px");
  });

  it("is relative to the tooltip's own containing block", () => {
    const { targetEl, tooltip } = setup(centered, undefined, { left: 30, top: -50 });

    alignTooltip(tooltip, targetEl, "right");

    expect(tooltip.style.left).toBe("190px");
    expect(tooltip.style.top).toBe("190px");
  });
});
