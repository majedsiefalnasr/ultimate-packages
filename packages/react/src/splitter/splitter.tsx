import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { splitterStyleModule } from "./splitter-style";

export interface USplitterPanelConfig {
  content: React.ReactNode;
  /** Initial size, as a percentage. Panels without one share the splitter equally. */
  size?: number;
  /** Minimum size of this panel, as a percentage of the splitter's total size. */
  minSize?: number;
  /**
   * Attributes for this panel's wrapper. `tabIndex`, `aria-label` and
   * `aria-labelledby` describe the separator after the panel instead.
   */
  attrs?: React.HTMLAttributes<HTMLDivElement>;
}

export interface USplitterResizeEvent {
  originalEvent: Event;
  sizes: number[];
}

export interface USplitterHandle {
  getElement: () => HTMLDivElement | null;
}

export interface USplitterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  panels: USplitterPanelConfig[];
  layout?: "horizontal" | "vertical";
  gutterSize?: number;
  /** Percentage moved by each keyboard step. */
  step?: number;
  /** Storage key; panel sizes are saved and restored when it is set. */
  stateKey?: string;
  stateStorage?: "session" | "local";
  onResizeStart?: (event: USplitterResizeEvent) => void;
  onResizeEnd?: (event: USplitterResizeEvent) => void;
  /** Renders without Ultimate's classes and styles. */
  unstyled?: boolean;
  /** Pass-through attributes per section: `root`, `panel`, `gutter`, `gutterHandler`. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

const configuredSizes = (panels: USplitterPanelConfig[]): number[] =>
  panels.map((panel) => panel.size ?? 100 / panels.length);

function getStorage(stateStorage: string): Storage {
  switch (stateStorage) {
    case "local":
      return window.localStorage;
    case "session":
      return window.sessionStorage;
    default:
      throw new Error(
        `${stateStorage} is not a valid value for the state storage, supported values are "local" and "session".`
      );
  }
}

function readState(key: string, stateStorage: string, count: number): number[] | null {
  const stored = getStorage(stateStorage).getItem(key);
  if (!stored) return null;
  try {
    const sizes: unknown = JSON.parse(stored);
    return Array.isArray(sizes) && sizes.length === count && sizes.every(Number.isFinite)
      ? (sizes as number[])
      : null;
  } catch {
    return null;
  }
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Splitter`/`SplitterPanel`
 * components (real source: `components/lib/splitter/Splitter.js`/
 * `SplitterBase.js`). Panels come from a `panels` array instead of
 * `SplitterPanel` children.
 *
 * Sizes, `stateKey`/`stateStorage` persistence, keyboard resizing (arrows,
 * Home, End, Enter) and separator semantics follow PrimeReact. A drag keeps
 * the total of the two panels beside the gutter.
 */
export const USplitter = React.forwardRef<USplitterHandle, USplitterProps>(function SplitterRender(
  {
    panels,
    layout = "horizontal",
    gutterSize = 4,
    step = 5,
    stateKey,
    stateStorage = "session",
    onResizeStart,
    onResizeEnd,
    className,
    style,
    unstyled,
    pt,
    ptOptions,
    ...rest
  },
  ref
): React.ReactElement {
  const { cx } = useComponentBase({
    componentName: "splitter",
    styleModule: splitterStyleModule,
    unstyled,
  });
  const mergeProps = useMergeProps();
  const uid = React.useId();
  const [panelSizes, setPanelSizes] = React.useState(() => configuredSizes(panels));
  const [resizing, setResizing] = React.useState(false);
  // Read by the document listeners, which outlive the render that added them.
  const panelSizesRef = React.useRef(panelSizes);
  panelSizesRef.current = panelSizes;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const dragRef = React.useRef({
    size: 0,
    startPos: 0,
    index: 0,
    prevPanelSize: 0,
    nextPanelSize: 0,
  });
  const repeatTimerRef = React.useRef<ReturnType<typeof setInterval>>();
  const dragCleanupRef = React.useRef<(() => void) | undefined>();
  const panelRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [nestedPanels, setNestedPanels] = React.useState<boolean[]>([]);
  const horizontal = layout === "horizontal";

  const ptProps = { layout, gutterSize, step, stateKey, stateStorage, pt, ptOptions };
  const { ptm } = createPassThrough("splitter", {
    props: ptProps,
    state: { panelSizes, resizing },
  });
  // `useMergeProps` replaces `style`, so pt styles are merged by hand.
  const styled = (
    section: Record<string, unknown> | undefined,
    ...styles: (object | undefined)[]
  ) => {
    const merged = Object.assign({}, ...styles, section?.["style"]);
    return Object.keys(merged).length > 0
      ? { ...section, style: merged as React.CSSProperties }
      : (section ?? {});
  };

  React.useImperativeHandle(ref, () => ({ getElement: () => rootRef.current }), []);

  const applySizes = (sizes: number[]) => {
    panelSizesRef.current = sizes;
    setPanelSizes(sizes);
  };

  const savedSizes = () => (stateKey ? readState(stateKey, stateStorage, panels.length) : null);

  // Storage is read after mount, so server and first client render agree. Saved sizes win
  // over configured ones, and both effects may safely run twice (StrictMode).
  React.useEffect(
    () => applySizes(savedSizes() ?? configuredSizes(panels)),
    [panels.map((panel) => panel.size ?? "auto").join()]
  );
  // A new key or storage loads its saved sizes; without any, the current sizes stay.
  React.useEffect(() => {
    const saved = savedSizes();
    if (saved) applySizes(saved);
  }, [stateKey, stateStorage]);

  const pointFrom = (event: MouseEvent | TouchEvent): { pageX: number; pageY: number } =>
    "changedTouches" in event ? event.changedTouches[0] : event;

  const resizeStart = (event: Event, index: number) => {
    const root = rootRef.current;
    const drag = dragRef.current;
    drag.size = (horizontal ? root?.offsetWidth : root?.offsetHeight) ?? 0;
    drag.index = index;
    drag.prevPanelSize = panelSizesRef.current[index] ?? 0;
    drag.nextPanelSize = panelSizesRef.current[index + 1] ?? 0;
    setResizing(true);
    onResizeStart?.({ originalEvent: event, sizes: [...panelSizesRef.current] });
  };

  const resizeTo = (newPrevPanelSize: number) => {
    const { index, prevPanelSize, nextPanelSize } = dragRef.current;
    const prevMin = panels[index]?.minSize ?? 0;
    const nextMin = panels[index + 1]?.minSize ?? 0;
    const pairSize = prevPanelSize + nextPanelSize;
    if (pairSize < prevMin + nextMin) return;

    const next = [...panelSizesRef.current];
    next[index] = Math.min(Math.max(prevMin, newPrevPanelSize), pairSize - nextMin);
    next[index + 1] = pairSize - next[index];
    applySizes(next);
  };

  const drag = (event: MouseEvent | TouchEvent) => {
    const { size, startPos, prevPanelSize } = dragRef.current;
    if (size === 0) return;
    const point = pointFrom(event);
    const position = horizontal ? point.pageX : point.pageY;
    resizeTo(prevPanelSize + ((position - startPos) * 100) / size);
  };

  const resizeEnd = (event: Event) => {
    setResizing(false);
    if (stateKey) {
      getStorage(stateStorage).setItem(stateKey, JSON.stringify(panelSizesRef.current));
    }
    onResizeEnd?.({ originalEvent: event, sizes: [...panelSizesRef.current] });
  };

  const startDrag = (event: MouseEvent | TouchEvent, index: number) => {
    const [moveType, endType] =
      "changedTouches" in event
        ? (["touchmove", "touchend"] as const)
        : (["mousemove", "mouseup"] as const);
    const point = pointFrom(event);
    dragRef.current.startPos = horizontal ? point.pageX : point.pageY;
    resizeStart(event, index);

    const removeListeners = () => {
      document.removeEventListener(moveType, drag);
      document.removeEventListener(endType, onEnd);
      dragCleanupRef.current = undefined;
    };
    const onEnd = (endEvent: Event) => {
      removeListeners();
      resizeEnd(endEvent);
    };
    document.addEventListener(moveType, drag);
    document.addEventListener(endType, onEnd);
    dragCleanupRef.current = removeListeners;
  };

  const clearRepeatTimer = () => {
    clearInterval(repeatTimerRef.current);
    repeatTimerRef.current = undefined;
  };

  // Unmounting mid-drag or mid-keyboard-repeat must not keep firing or write storage.
  React.useEffect(
    () => () => {
      clearRepeatTimer();
      dragCleanupRef.current?.();
    },
    []
  );

  const onGutterKeyDown = (event: React.KeyboardEvent, index: number) => {
    const nativeEvent = event.nativeEvent;
    const pairSize = () =>
      (panelSizesRef.current[index] ?? 0) + (panelSizesRef.current[index + 1] ?? 0);
    const prevMin = panels[index]?.minSize ?? 0;
    const nextMin = panels[index + 1]?.minSize ?? 0;
    const moveTo = (size: number) => {
      resizeStart(nativeEvent, index);
      resizeTo(size);
    };
    const repeat = (delta: number) => {
      clearRepeatTimer();
      const move = () => moveTo((panelSizesRef.current[index] ?? 0) + delta);
      move();
      repeatTimerRef.current = setInterval(move, 40);
    };

    switch (event.code) {
      case "ArrowLeft":
        if (horizontal) repeat(-step);
        break;
      case "ArrowRight":
        if (horizontal) repeat(step);
        break;
      // Vertically, ArrowDown grows the panel above the gutter.
      case "ArrowDown":
        if (!horizontal) repeat(step);
        break;
      case "ArrowUp":
        if (!horizontal) repeat(-step);
        break;
      case "Home":
        moveTo(pairSize() - nextMin);
        break;
      case "End":
        moveTo(prevMin);
        break;
      case "Enter":
      case "NumpadEnter": {
        const expanded = (panelSizesRef.current[index] ?? 0) >= pairSize() - (nextMin || 5) - 0.01;
        moveTo(expanded ? prevMin : pairSize() - nextMin);
        break;
      }
      default:
        return;
    }
    event.preventDefault();
  };

  const onGutterKeyUp = (event: React.KeyboardEvent) => {
    clearRepeatTimer();
    resizeEnd(event.nativeEvent);
  };

  const gutterStyle: React.CSSProperties = horizontal
    ? { width: `${gutterSize}px` }
    : { height: `${gutterSize}px` };

  const gutterCount = Math.max(panels.length - 1, 0);

  // A panel is nested when a splitter sits anywhere inside it, as in PrimeReact. Checked after
  // every render; the state only changes when a panel's answer changes, so this settles.
  React.useEffect(() => {
    const next = panels.map((_, index) => {
      const panelEl = panelRefs.current[index];
      return panelEl?.querySelector("[data-u-splitter]") != null;
    });
    setNestedPanels((prev) =>
      prev.length === next.length && prev.every((value, i) => value === next[i]) ? prev : next
    );
  });

  return (
    <div
      ref={rootRef}
      {...mergeProps(
        {
          className: [cx("root", { layout }), className].filter(Boolean).join(" ") || undefined,
          "data-resizing": resizing || undefined,
          "data-u-splitter": "",
        },
        rest,
        styled(ptm("root"), style)
      )}
    >
      {panels.map((panel, index) => {
        const {
          tabIndex,
          "aria-label": ariaLabel,
          "aria-labelledby": ariaLabelledby,
          ...attrs
        } = panel.attrs ?? {};
        const panelId = attrs.id ?? `${uid}_${index}`;
        const nested = nestedPanels[index] ?? false;
        const size = panelSizes[index] ?? 0;
        const panelPt = ptm("panel", { context: { index, nested } });
        const handlePt = ptm("gutterHandler");

        return (
          // panels have no stable identity in this config-driven shape
          <React.Fragment key={index}>
            <div
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              {...mergeProps(
                attrs,
                {
                  id: panelId,
                  className: cx("panel", { nested }),
                  role: "presentation",
                  tabIndex: -1,
                },
                styled(panelPt, attrs.style, {
                  flexBasis: `calc(${size}% - ${gutterCount * gutterSize}px)`,
                })
              )}
            >
              {panel.content}
            </div>
            {index !== panels.length - 1 && (
              <div
                {...mergeProps(
                  {
                    className: cx("gutter"),
                    onMouseDown: (e: React.MouseEvent) => startDrag(e.nativeEvent, index),
                    onTouchStart: (e: React.TouchEvent) => startDrag(e.nativeEvent, index),
                  },
                  ptm("gutter")
                )}
              >
                <div
                  {...mergeProps(
                    {
                      className: cx("gutterHandle"),
                      role: "separator",
                      tabIndex: tabIndex ?? 0,
                      "aria-orientation": horizontal ? "vertical" : "horizontal",
                      "aria-controls": panelId,
                      "aria-label": ariaLabel,
                      "aria-labelledby": ariaLabelledby,
                      "aria-valuenow": size,
                      "aria-valuetext": `${size.toFixed(0)}%`,
                      "aria-valuemin": panel.minSize ?? 0,
                      "aria-valuemax": 100,
                      onKeyDown: (e: React.KeyboardEvent) => onGutterKeyDown(e, index),
                      onKeyUp: onGutterKeyUp,
                    },
                    styled(handlePt, gutterStyle)
                  )}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
});
USplitter.displayName = "USplitter";
