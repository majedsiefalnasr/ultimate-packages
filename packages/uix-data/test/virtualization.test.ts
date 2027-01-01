import { describe, expect, it } from "vitest";
import {
  calculateContentTranslate,
  calculateLast,
  calculateLazyRange,
  calculateNumItemsInViewport,
  calculateScrollInViewPosition,
  resolveItemSize,
} from "../src/virtualization/index";

describe("calculateNumItemsInViewport", () => {
  it("computes the ceiling item count for normal input", () => {
    expect(calculateNumItemsInViewport(500, 50)).toBe(10);
  });

  it("computes the ceiling item count when itemSize does not evenly divide contentSize", () => {
    expect(calculateNumItemsInViewport(505, 50)).toBe(11);
  });

  it("falls back to a single item when itemSize is 0 but contentSize is nonzero", () => {
    expect(calculateNumItemsInViewport(500, 0)).toBe(1);
  });

  it("returns 0 when both contentSize and itemSize are 0 (Angular's safer zero-guard; React/Vue's real source would produce NaN here)", () => {
    expect(calculateNumItemsInViewport(0, 0)).toBe(0);
  });
});

describe("calculateLast", () => {
  it("uses a 2x tolerance buffer when first is below numToleratedItems", () => {
    // first=1, numItemsInViewport=10, numToleratedItems=5 -> 1 + 10 + 2*5 = 21
    expect(calculateLast(1, 10, 5)).toBe(21);
  });

  it("uses a 3x tolerance buffer when first is at or above numToleratedItems", () => {
    // first=5, numItemsInViewport=10, numToleratedItems=5 -> 5 + 10 + 3*5 = 30
    expect(calculateLast(5, 10, 5)).toBe(30);
  });

  it("accepts the isColumns parameter without affecting the pure offset math (no array-bounds clamping is performed here)", () => {
    expect(calculateLast(1, 10, 5, true)).toBe(21);
    expect(calculateLast(1, 10, 5, false)).toBe(21);
  });
});

describe("resolveItemSize", () => {
  it("resolves scalar itemSize for vertical, horizontal, and both orientations", () => {
    expect(resolveItemSize(40, "vertical")).toEqual({ rows: 40, cols: 40 });
    expect(resolveItemSize(80, "horizontal")).toEqual({ rows: 0, cols: 80 });
    expect(resolveItemSize(50, "both")).toEqual({ rows: 50, cols: 50 });
  });

  it("resolves tuple itemSize [rows, cols] for two-axis grids", () => {
    expect(resolveItemSize([30, 120], "both")).toEqual({ rows: 30, cols: 120 });
    expect(resolveItemSize([30], "both")).toEqual({ rows: 30, cols: 30 });
  });
});

describe("calculateLazyRange", () => {
  it("returns clamped [first, last] when step is 0 or negative", () => {
    expect(calculateLazyRange(5, 25, 100, 0)).toEqual({ first: 5, last: 25 });
    expect(calculateLazyRange(-2, 120, 50, 0)).toEqual({ first: 0, last: 50 });
  });

  it("returns { first: 0, last: 0 } when count is 0", () => {
    expect(calculateLazyRange(0, 10, 0, 20)).toEqual({ first: 0, last: 0 });
  });

  it("aligns lazy range to step page boundaries covering the visible window", () => {
    expect(calculateLazyRange(0, 10, 100, 20)).toEqual({ first: 0, last: 20 });
    expect(calculateLazyRange(18, 32, 100, 20)).toEqual({ first: 0, last: 40 });
    expect(calculateLazyRange(25, 35, 100, 20)).toEqual({ first: 20, last: 40 });
    expect(calculateLazyRange(90, 100, 95, 20)).toEqual({ first: 80, last: 95 });
  });
});

describe("calculateScrollInViewPosition", () => {
  it("aligns the index to the viewport start, even when it is already visible", () => {
    expect(calculateScrollInViewPosition(2, 40, 5, "to-start")).toBe(80);
    expect(calculateScrollInViewPosition(20, 40, 5, "to-start")).toBe(800);
  });

  it("aligns the index to the viewport end and clamps at the list start", () => {
    expect(calculateScrollInViewPosition(12, 40, 5, "to-end")).toBe(320);
    expect(calculateScrollInViewPosition(2, 40, 5, "to-end")).toBe(0);
  });

  it("scrolls directly to index * itemSize when direction is omitted", () => {
    expect(calculateScrollInViewPosition(4, 50, 5)).toBe(200);
  });
});

describe("calculateContentTranslate", () => {
  it("translates along active axes only", () => {
    expect(
      calculateContentTranslate({ rows: 3, cols: 2 }, { rows: 40, cols: 100 }, "vertical", false)
    ).toBe("translate3d(0px, 120px, 0px)");
    expect(
      calculateContentTranslate({ rows: 3, cols: 2 }, { rows: 40, cols: 100 }, "horizontal", false)
    ).toBe("translate3d(200px, 0px, 0px)");
    expect(
      calculateContentTranslate({ rows: 3, cols: 2 }, { rows: 40, cols: 100 }, "both", false)
    ).toBe("translate3d(200px, 120px, 0px)");
  });

  it("keeps translate at origin in appendOnly mode", () => {
    expect(
      calculateContentTranslate({ rows: 10, cols: 5 }, { rows: 40, cols: 100 }, "both", true)
    ).toBe("translate3d(0px, 0px, 0px)");
  });
});
