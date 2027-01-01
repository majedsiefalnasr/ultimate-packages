import getViewport from "./getViewport";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface AlignTooltipOptions {
  /** Arrow element, moved to the edge that faces the target. */
  arrow?: HTMLElement | null;
  /** Added to the computed vertical position, in pixels. */
  offsetTop?: number;
  /** Added to the computed horizontal position, in pixels. */
  offsetLeft?: number;
  /** Called with each tried side before the tooltip is measured, to set its side class. */
  onSide?: (side: TooltipSide) => void;
}

const SIDE_ORDER: Record<TooltipSide, TooltipSide[]> = {
  top: ["top", "bottom", "right", "left"],
  bottom: ["bottom", "top", "right", "left"],
  left: ["left", "right", "top", "bottom"],
  right: ["right", "left", "top", "bottom"],
};

/**
 * Places `tooltip` next to `target` and returns the side it ended up on. Tries
 * `side`, then the opposite side, then the other two, like PrimeNG 21.1.9
 * `Tooltip.align()`, and returns to `side` when none fits, like PrimeVue 4.5.5.
 *
 * Unlike Prime, positions are relative to the tooltip's own containing block,
 * so the tooltip stays next to its target whatever element it is appended to.
 */
export default function alignTooltip(
  tooltip: HTMLElement,
  target: Element,
  side: TooltipSide,
  { arrow, offsetTop = 0, offsetLeft = 0, onSide }: AlignTooltipOptions = {}
): TooltipSide {
  const viewport = getViewport();

  const place = (current: TooltipSide): boolean => {
    onSide?.(current);
    tooltip.style.left = "0px";
    tooltip.style.top = "0px";

    // With left and top at zero, the tooltip's box is the containing block origin.
    const box = tooltip.getBoundingClientRect();
    const anchor = target.getBoundingClientRect();
    const vertical = current === "top" || current === "bottom";

    let left: number;
    let top: number;
    if (vertical) {
      const centered = anchor.left + (anchor.width - box.width) / 2;
      left = Math.max(0, Math.min(centered, viewport.width - box.width));
      top = current === "top" ? anchor.top - box.height : anchor.bottom;
    } else {
      left = current === "left" ? anchor.left - box.width : anchor.right;
      top = anchor.top + (anchor.height - box.height) / 2;
    }
    left += offsetLeft;
    top += offsetTop;

    tooltip.style.left = `${left - box.left}px`;
    tooltip.style.top = `${top - box.top}px`;

    if (arrow) {
      const center = anchor.left + anchor.width / 2 - left;
      arrow.style.top = vertical ? (current === "bottom" ? "0px" : "") : "50%";
      arrow.style.bottom = current === "top" ? "0px" : "";
      arrow.style.right = current === "left" ? "0px" : "";
      arrow.style.left = vertical ? `${center}px` : current === "right" ? "0px" : "";
    }

    return (
      left >= 0 &&
      top >= 0 &&
      left + box.width <= viewport.width &&
      top + box.height <= viewport.height
    );
  };

  const fitting = SIDE_ORDER[side].find(place);
  if (fitting) return fitting;

  place(side);
  return side;
}
