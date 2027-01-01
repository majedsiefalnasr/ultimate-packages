/**
 * Number of items that fit in a viewport of the given size. Verified as
 * shared tolerance-buffered windowing math across PrimeNG, PrimeReact,
 * and PrimeVue's real Scroller/VirtualScroller source, with one
 * correction: this adopts Angular's real zero-guard
 * (`itemSize || contentSize`), which PrimeReact's and PrimeVue's real
 * implementations lack — their unguarded form would divide 0/0 and
 * return NaN when both arguments are 0.
 */
export function calculateNumItemsInViewport(contentSize: number, itemSize: number): number {
  return itemSize || contentSize ? Math.ceil(contentSize / (itemSize || contentSize)) : 0;
}

/**
 * Tolerance-buffered last-index offset for virtualized scrolling. Verified
 * as pure math (no array access, no DOM) at real Prime Scroller call
 * sites; callers must separately clamp the result against their own live
 * collection length — that clamp requires live state and is intentionally
 * excluded from this function.
 */
export function calculateLast(
  first: number,
  numItemsInViewport: number,
  numToleratedItems: number,
  isColumns?: boolean
): number {
  return first + numItemsInViewport + (first < numToleratedItems ? 2 : 3) * numToleratedItems;
}

export type ScrollerOrientation = "vertical" | "horizontal" | "both";

export interface ScrollerAxisSize {
  rows: number;
  cols: number;
}

/**
 * Resolves a single numeric or tuple `itemSize` into row/column pixel sizes
 * for the given scroller orientation.
 */
export function resolveItemSize(
  itemSize: number | readonly number[],
  orientation: ScrollerOrientation
): ScrollerAxisSize {
  if (Array.isArray(itemSize)) {
    const rows = itemSize[0] ?? 0;
    const cols = itemSize[1] ?? rows;
    return { rows, cols };
  }
  const size = itemSize as number;
  return orientation === "horizontal" ? { rows: 0, cols: size } : { rows: size, cols: size };
}

/**
 * Computes a page-aligned lazy load range covering `[first, last]` within
 * `[0, count]`. When `step <= 0`, returns `{ first, last }` clamped to `count`.
 */
export function calculateLazyRange(
  first: number,
  last: number,
  count: number,
  step: number
): { first: number; last: number } {
  const safeCount = Math.max(0, count);
  if (safeCount === 0) return { first: 0, last: 0 };
  const clampedFirst = Math.max(0, Math.min(safeCount, first));
  const clampedLast = Math.max(clampedFirst, Math.min(safeCount, last));
  if (step <= 0) {
    return { first: clampedFirst, last: clampedLast };
  }
  const start = Math.floor(clampedFirst / step) * step;
  const end = Math.min(safeCount, Math.max(start + step, Math.ceil(clampedLast / step) * step));
  return { first: start, last: end };
}

/**
 * Computes the target scroll offset (in pixels) for `scrollInView(index, to)`.
 * The requested item is always aligned: to the viewport end for `to-end`,
 * otherwise to the viewport start. Diverges from Prime (ADR-118).
 */
export function calculateScrollInViewPosition(
  index: number,
  itemSize: number,
  visibleCount: number,
  to?: "to-start" | "to-end"
): number {
  const first = to === "to-end" ? index - Math.max(1, visibleCount) + 1 : index;
  return Math.max(0, first * (itemSize || 0));
}

/**
 * Computes the CSS `translate3d(...)` offset for the scroller content wrapper.
 * In `appendOnly` mode, rendered items remain anchored from index 0.
 */
export function calculateContentTranslate(
  firstRows: number,
  firstCols: number,
  itemSizeRows: number,
  itemSizeCols: number,
  orientation: ScrollerOrientation,
  appendOnly: boolean
): string {
  if (appendOnly) return "translate3d(0px, 0px, 0px)";
  const x = orientation === "vertical" ? 0 : firstCols * itemSizeCols;
  const y = orientation === "horizontal" ? 0 : firstRows * itemSizeRows;
  return `translate3d(${x}px, ${y}px, 0px)`;
}
