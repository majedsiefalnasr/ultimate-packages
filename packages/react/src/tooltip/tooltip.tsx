import * as React from "react";
import {
  useComponentBase,
  createPassThrough,
  useMergeProps,
  Portal,
  useZIndex,
  useGlobalEscapeKey,
  useDisplayOrder,
  ESCAPE_PRIORITIES,
  type PortalProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { alignTooltip, getViewport, type TooltipSide } from "@ultimate/uix-utils/dom";
import { tooltipStyleModule } from "./tooltip-style";

export interface UTooltipProps {
  target: React.RefObject<HTMLElement> | HTMLElement | string | string[];
  content?: React.ReactNode;
  /** Preferred side. Another side is used when this one leaves the viewport. */
  position?: TooltipSide;
  event?: "hover" | "focus" | "both";
  showDelay?: number;
  hideDelay?: number;
  disabled?: boolean;
  closeOnEscape?: boolean;
  autoZIndex?: boolean;
  baseZIndex?: number;
  /** When false, the tooltip stays open while the pointer is over it. */
  autoHide?: boolean;
  /** Moves the tooltip with the pointer. */
  mouseTrack?: boolean;
  /** Horizontal distance from the pointer when `mouseTrack` is set. */
  mouseTrackLeft?: number;
  /** Vertical distance from the pointer when `mouseTrack` is set. */
  mouseTrackTop?: number;
  /** Where the tooltip is rendered. Defaults to `document.body`. */
  appendTo?: PortalProps["appendTo"];
  id?: string;
  className?: string;
  /** Pass-through attributes for the `root`, `arrow` and `text` sections. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
  unstyled?: boolean;
}

const SIDES: TooltipSide[] = ["top", "bottom", "left", "right"];

function resolveTargetElement(target: UTooltipProps["target"]): HTMLElement | null {
  if (typeof target === "string") return document.querySelector<HTMLElement>(target);
  if (Array.isArray(target)) {
    return target.length ? document.querySelector<HTMLElement>(target[0]) : null;
  }
  if (target instanceof HTMLElement) return target;
  return target.current;
}

export function UTooltip({
  target,
  content,
  position = "right",
  event = "hover",
  showDelay = 0,
  hideDelay = 0,
  disabled = false,
  closeOnEscape = false,
  autoZIndex = true,
  baseZIndex,
  autoHide = true,
  mouseTrack = false,
  mouseTrackLeft = 5,
  mouseTrackTop = 5,
  appendTo,
  id,
  className,
  pt,
  ptOptions,
  unstyled,
}: UTooltipProps): React.ReactElement | null {
  const { cx, isUnstyled } = useComponentBase({
    componentName: "tooltip",
    styleModule: tooltipStyleModule,
    unstyled,
  });
  const { ptm } = createPassThrough("tooltip", { props: { pt, ptOptions } });
  const mergeProps = useMergeProps();
  const { set: setZIndex, clear: clearZIndex } = useZIndex();
  const [visible, setVisible] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const arrowRef = React.useRef<HTMLDivElement>(null);
  const pointer = React.useRef<{ x: number; y: number } | null>(null);
  const generatedPanelId = React.useId();
  const panelId = id ?? generatedPanelId;
  const showTimeout = React.useRef<ReturnType<typeof setTimeout>>();
  const hideTimeout = React.useRef<ReturnType<typeof setTimeout>>();

  const isCloseOnEscape = visible && closeOnEscape;
  const displayOrder = useDisplayOrder("tooltip", isCloseOnEscape);

  const hide = React.useCallback(() => {
    clearTimeout(showTimeout.current);
    clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => setVisible(false), hideDelay);
  }, [hideDelay]);

  useGlobalEscapeKey({
    callback: hide,
    when: isCloseOnEscape,
    priority: [ESCAPE_PRIORITIES.TOOLTIP, displayOrder],
  });

  function show() {
    if (disabled || !content) return;
    clearTimeout(showTimeout.current);
    clearTimeout(hideTimeout.current);
    showTimeout.current = setTimeout(() => setVisible(true), showDelay);
  }

  function align() {
    const panel = panelRef.current;
    const el = resolveTargetElement(target);
    if (!panel || !el) return;

    const side = alignTooltip(panel, el, position, {
      arrow: arrowRef.current,
      onSide: (current) => {
        if (isUnstyled) return;
        panel.classList.remove(...SIDES.map((name) => `u-tooltip-${name}`));
        panel.classList.add(`u-tooltip-${current}`);
      },
    });
    if (mouseTrack && pointer.current) followPointer(panel, side, pointer.current);
  }

  // The offsets around the pointer match PrimeReact 10.9.9's `Tooltip.align()`.
  function followPointer(
    panel: HTMLElement,
    side: TooltipSide,
    { x, y }: { x: number; y: number }
  ) {
    const box = panel.getBoundingClientRect();
    const viewport = getViewport();
    let left = x - box.width / 2 + mouseTrackLeft;
    let top = y - box.height / 2 + mouseTrackTop;
    if (side === "left") left = x - box.width - mouseTrackLeft;
    if (side === "right") left = x + mouseTrackLeft;
    if (side === "top") top = y - box.height - mouseTrackTop;
    if (side === "bottom") top = y + mouseTrackTop;
    left = Math.max(0, Math.min(left, viewport.width - box.width));

    // The arrow follows the pointer's side of the tooltip, not the target's centre.
    const arrow = arrowRef.current;
    if (arrow && (side === "top" || side === "bottom")) arrow.style.left = "50%";
    if (arrow && (side === "left" || side === "right")) arrow.style.top = "50%";

    panel.style.left = `${parseFloat(panel.style.left) + left - box.left}px`;
    panel.style.top = `${parseFloat(panel.style.top) + top - box.top}px`;
  }

  // Bound again after each render, so the listeners never read stale props.
  React.useEffect(() => {
    const el = resolveTargetElement(target);
    if (!el) return;

    const onMouseLeave = (e: MouseEvent) => {
      if (!autoHide && panelRef.current?.contains(e.relatedTarget as Node | null)) return;
      hide();
    };
    // Recorded on entry too, so a new hover never starts at the last exit point.
    const onMouseEnter = (e: MouseEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      show();
    };
    const onMouseMove = (e: MouseEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      align();
    };

    const listeners: [string, EventListener][] = [];
    if (event !== "focus") {
      listeners.push(
        ["mouseenter", onMouseEnter as EventListener],
        ["mouseleave", onMouseLeave as EventListener]
      );
      if (mouseTrack) listeners.push(["mousemove", onMouseMove as EventListener]);
    }
    if (event !== "hover") listeners.push(["focus", show], ["blur", hide]);

    for (const [type, listener] of listeners) el.addEventListener(type, listener);
    return () => {
      for (const [type, listener] of listeners) el.removeEventListener(type, listener);
    };
  });

  React.useEffect(
    () => () => {
      clearTimeout(showTimeout.current);
      clearTimeout(hideTimeout.current);
    },
    []
  );

  React.useEffect(() => {
    if (!disabled && content) return;
    clearTimeout(showTimeout.current);
    clearTimeout(hideTimeout.current);
    setVisible(false);
  }, [disabled, content]);

  React.useEffect(() => {
    if (!visible) return;
    const el = resolveTargetElement(target);
    if (!el) return;
    const ids = () => el.getAttribute("aria-describedby")?.split(" ").filter(Boolean) ?? [];

    if (!ids().includes(panelId)) {
      el.setAttribute("aria-describedby", [...ids(), panelId].join(" "));
    }
    return () => {
      const remaining = ids().filter((tokenId) => tokenId !== panelId);
      if (remaining.length > 0) el.setAttribute("aria-describedby", remaining.join(" "));
      else el.removeAttribute("aria-describedby");
    };
  }, [visible, panelId, target]);

  React.useLayoutEffect(() => {
    if (visible) align();
  });

  React.useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!visible || !autoZIndex || !panel) return;
    setZIndex("tooltip", panel, baseZIndex);
    return () => clearZIndex(panel);
  }, [visible, autoZIndex, baseZIndex]);

  if (!content) return null;

  // `mergeProps` replaces `style`, so a pass-through style is merged here.
  const { style: rootStyle, ...rootPt } = (ptm("root") ?? {}) as Record<string, unknown>;

  const panel = (
    <div
      ref={panelRef}
      {...mergeProps(
        {
          id: panelId,
          role: "tooltip",
          "aria-hidden": !visible,
          className: [cx("root", { position }), className].filter(Boolean).join(" ") || undefined,
          // `position` is set inline so that unstyled tooltips can be placed.
          style: {
            position: "absolute",
            display: "inline-block",
            width: "fit-content",
            pointerEvents: autoHide ? "none" : "auto",
            ...(rootStyle as React.CSSProperties),
          },
          onMouseEnter: () => clearTimeout(hideTimeout.current),
          onMouseLeave: (e: React.MouseEvent) => {
            if (autoHide) return;
            const el = resolveTargetElement(target);
            // React reports `window` when the pointer leaves the React root.
            const next = e.relatedTarget;
            if (!(next instanceof Node && el?.contains(next))) hide();
          },
        },
        rootPt
      )}
    >
      <div ref={arrowRef} {...mergeProps({ className: cx("arrow") }, ptm("arrow"))} />
      <div {...mergeProps({ className: cx("text") }, ptm("text"))}>{content}</div>
    </div>
  );

  return <Portal element={panel} appendTo={appendTo} visible={visible} />;
}
