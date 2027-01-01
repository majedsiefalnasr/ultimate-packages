import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import {
  calculateContentTranslate,
  calculateLast,
  calculateLazyRange,
  calculateNumItemsInViewport,
  calculateScrollInViewPosition,
  resolveItemSize,
  type ScrollerOrientation,
} from "@ultimate/uix-data";
import { scrollerStyleModule } from "./scroller-style";

export interface UScrollerItemOptions {
  index: number;
  count: number;
  first: boolean;
  last: boolean;
  even: boolean;
  odd: boolean;
  numCols?: number;
}

export interface UScrollerContentOptions {
  items: { index: number; value: unknown }[];
  getItemOptions: (index: number) => UScrollerItemOptions;
  getLoaderOptions: (index: number) => UScrollerItemOptions;
  itemSize: number | number[];
  loading: boolean;
  columns?: unknown[];
  contentStyle: React.CSSProperties;
  spacerStyle: React.CSSProperties;
  vertical: boolean;
  horizontal: boolean;
  both: boolean;
}

export type UScrollerIndexRange = number | { rows: number; cols: number };

export interface UScrollerRangeEvent {
  first: UScrollerIndexRange;
  last: UScrollerIndexRange;
}

export interface UScrollerRenderedRange {
  first: UScrollerIndexRange;
  last: UScrollerIndexRange;
  viewport: {
    first: UScrollerIndexRange;
    last: UScrollerIndexRange;
  };
}

export interface UScrollerProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onScroll" | "children"
> {
  items: unknown[];
  itemSize: number | number[];
  scrollHeight?: string;
  scrollWidth?: string;
  orientation?: ScrollerOrientation;
  columns?: unknown[];
  numToleratedItems?: number;
  delay?: number;
  resizeDelay?: number;
  disabled?: boolean;
  loaderDisabled?: boolean;
  showLoader?: boolean;
  showSpacer?: boolean;
  lazy?: boolean;
  step?: number;
  loading?: boolean;
  appendOnly?: boolean;
  inline?: boolean;
  autoSize?: boolean;
  tabIndex?: number;
  trackBy?: (index: number, item: unknown) => unknown;
  onLazyLoad?: (event: { first: number; last: number }) => void;
  onScroll?: (event: React.UIEvent<HTMLDivElement>) => void;
  onScrollIndexChange?: (event: UScrollerRangeEvent) => void;
  contentTemplate?: (options: UScrollerContentOptions) => React.ReactNode;
  loaderTemplate?: (options: UScrollerItemOptions) => React.ReactNode;
  loadingIconTemplate?: () => React.ReactNode;
  unstyled?: boolean;
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

export interface UScrollerHandle {
  scrollTo: (options: ScrollToOptions) => void;
  scrollToIndex: (index: number | [number, number], behavior?: ScrollBehavior) => void;
  scrollInView: (
    index: number | [number, number],
    to?: "to-start" | "to-end",
    behavior?: ScrollBehavior
  ) => void;
  getRenderedRange: () => UScrollerRenderedRange;
}

export const UScroller = React.forwardRef<UScrollerHandle, UScrollerProps>(
  (props, forwardedRef) => {
    const {
      items,
      itemSize,
      scrollHeight,
      scrollWidth,
      orientation = "vertical",
      columns,
      numToleratedItems: numToleratedItemsProp,
      delay = 0,
      resizeDelay = 10,
      disabled = false,
      loaderDisabled = false,
      showLoader = false,
      showSpacer = true,
      lazy = false,
      step = 0,
      loading,
      appendOnly = false,
      inline = false,
      autoSize = false,
      tabIndex = 0,
      trackBy,
      onLazyLoad,
      onScroll,
      onScrollIndexChange,
      contentTemplate,
      loaderTemplate,
      loadingIconTemplate,
      className,
      style,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;

    const { cx } = useComponentBase({
      componentName: "scroller",
      styleModule: scrollerStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("scroller", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();

    const elementRef = React.useRef<HTMLDivElement>(null);
    const scrollTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const resizeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const lastLazyRangeRef = React.useRef<{ first: number; last: number } | undefined>(undefined);
    const lastIndexRangeRef = React.useRef<
      { firstRow: number; lastRow: number; firstCol: number; lastCol: number } | undefined
    >(undefined);
    const autoSizedRef = React.useRef(false);
    const autoSizeDefaultRef = React.useRef<{ width?: number; height?: number }>({});

    const [contentHeightState, setContentHeightState] = React.useState(0);
    const [contentWidthState, setContentWidthState] = React.useState(0);
    const [firstRowState, setFirstRowState] = React.useState(0);
    const [firstColState, setFirstColState] = React.useState(0);
    const [dLoading, setDLoading] = React.useState(false);

    const isVertical = orientation === "vertical";
    const isHorizontal = orientation === "horizontal";
    const isBoth = orientation === "both";
    const hasColumns = Array.isArray(columns) && columns.length > 0;
    const sizes = resolveItemSize(itemSize, orientation);

    const numRowsInViewport = calculateNumItemsInViewport(contentHeightState, sizes.rows);
    const numColsInViewport = calculateNumItemsInViewport(contentWidthState, sizes.cols);
    const activeNumItemsInViewport = isHorizontal ? numColsInViewport : numRowsInViewport;

    const rowTolerated =
      numToleratedItemsProp !== undefined
        ? numToleratedItemsProp
        : Math.ceil(numRowsInViewport / 2);
    const colTolerated =
      numToleratedItemsProp !== undefined
        ? numToleratedItemsProp
        : Math.ceil(numColsInViewport / 2);

    const lastRow = Math.min(
      items ? items.length : 0,
      calculateLast(firstRowState, numRowsInViewport, rowTolerated)
    );
    const colTotalLen = columns
      ? columns.length
      : isBoth
        ? Array.isArray(items[0])
          ? (items[0] as unknown[]).length
          : 0
        : items.length;
    const lastCol = Math.min(
      colTotalLen,
      calculateLast(firstColState, numColsInViewport, colTolerated, true)
    );

    const activeFirst = isHorizontal ? firstColState : firstRowState;
    const activeLast = isHorizontal ? lastCol : lastRow;

    const firstRowRef = React.useRef(firstRowState);
    const firstColRef = React.useRef(firstColState);
    firstRowRef.current = firstRowState;
    firstColRef.current = firstColState;

    const emitLazyLoad = React.useCallback(
      (first: number, last: number, isInitial: boolean) => {
        if (!lazy || !onLazyLoad) return false;
        const range = calculateLazyRange(
          first,
          last,
          isHorizontal ? colTotalLen : items.length,
          step
        );
        if (
          !isInitial &&
          lastLazyRangeRef.current &&
          lastLazyRangeRef.current.first === range.first &&
          lastLazyRangeRef.current.last === range.last
        ) {
          return false;
        }
        lastLazyRangeRef.current = range;
        Promise.resolve().then(() => onLazyLoad(range));
        return true;
      },
      [lazy, onLazyLoad, items.length, isHorizontal, colTotalLen, step]
    );

    const scheduleAutoSize = React.useCallback(() => {
      Promise.resolve().then(() => {
        const el = elementRef.current;
        if (!el) return;
        const content = el.querySelector<HTMLElement>("[data-u-scroller-content]");
        if (!content) return;

        const prevMinH = content.style.minHeight;
        const prevMinW = content.style.minWidth;
        const prevPos = content.style.position;
        const prevContain = el.style.contain;

        content.style.minHeight = "auto";
        content.style.minWidth = "auto";
        content.style.position = "relative";
        el.style.contain = "none";

        const measuredW = content.offsetWidth;
        const measuredH = content.offsetHeight;

        content.style.minHeight = prevMinH;
        content.style.minWidth = prevMinW;
        content.style.position = prevPos;
        el.style.contain = prevContain;
        autoSizedRef.current = true;

        if (isHorizontal || isBoth) {
          const defaultW = autoSizeDefaultRef.current.width ?? el.offsetWidth;
          if (measuredW < defaultW) {
            el.style.width = `${measuredW}px`;
          } else if (scrollWidth) {
            el.style.width = scrollWidth;
          } else if (defaultW) {
            el.style.width = `${defaultW}px`;
          }
        }
        if (isVertical || isBoth) {
          const defaultH = autoSizeDefaultRef.current.height ?? el.offsetHeight;
          if (measuredH < defaultH) {
            el.style.height = `${measuredH}px`;
          } else if (scrollHeight) {
            el.style.height = scrollHeight;
          } else if (defaultH) {
            el.style.height = `${defaultH}px`;
          }
        }
      });
    }, [isHorizontal, isVertical, isBoth, scrollWidth, scrollHeight]);

    React.useImperativeHandle(forwardedRef, () => ({
      scrollTo: (options: ScrollToOptions) => elementRef.current?.scrollTo(options),
      scrollToIndex: (index: number | [number, number], behavior: ScrollBehavior = "auto") => {
        const el = elementRef.current;
        if (!el) return;
        if (isBoth && Array.isArray(index)) {
          el.scrollTo({ top: index[0] * sizes.rows, left: index[1] * sizes.cols, behavior });
          return;
        }
        const idx = Array.isArray(index) ? index[0] : index;
        if (isHorizontal) {
          el.scrollTo({ left: idx * sizes.cols, behavior });
        } else {
          el.scrollTo({ top: idx * sizes.rows, behavior });
        }
      },
      scrollInView: (
        index: number | [number, number],
        to?: "to-start" | "to-end",
        behavior: ScrollBehavior = "auto"
      ) => {
        const el = elementRef.current;
        if (!el) return;
        if (isBoth && Array.isArray(index)) {
          el.scrollTo({
            top: calculateScrollInViewPosition(index[0], sizes.rows, numRowsInViewport, to),
            left: calculateScrollInViewPosition(index[1], sizes.cols, numColsInViewport, to),
            behavior,
          });
          return;
        }
        const idx = Array.isArray(index) ? index[0] : index;
        if (isHorizontal) {
          el.scrollTo({
            left: calculateScrollInViewPosition(idx, sizes.cols, numColsInViewport, to),
            behavior,
          });
        } else {
          el.scrollTo({
            top: calculateScrollInViewPosition(idx, sizes.rows, numRowsInViewport, to),
            behavior,
          });
        }
      },
      getRenderedRange: () => {
        const el = elementRef.current;
        const vpFirstRow = Math.floor((el?.scrollTop ?? 0) / (sizes.rows || 1));
        const vpLastRow = vpFirstRow + numRowsInViewport;
        const vpFirstCol = Math.floor((el?.scrollLeft ?? 0) / (sizes.cols || 1));
        const vpLastCol = vpFirstCol + numColsInViewport;
        if (isBoth) {
          return {
            first: { rows: firstRowState, cols: firstColState },
            last: { rows: lastRow, cols: lastCol },
            viewport: {
              first: { rows: vpFirstRow, cols: vpFirstCol },
              last: { rows: vpLastRow, cols: vpLastCol },
            },
          };
        }
        return {
          first: activeFirst,
          last: activeLast,
          viewport: {
            first: isHorizontal ? vpFirstCol : vpFirstRow,
            last: isHorizontal ? vpLastCol : vpLastRow,
          },
        };
      },
    }));

    React.useEffect(() => {
      const el = elementRef.current;
      if (!el) return;
      setContentHeightState(el.offsetHeight);
      setContentWidthState(el.offsetWidth);
      autoSizeDefaultRef.current = { width: el.offsetWidth, height: el.offsetHeight };

      let hasNonZeroSize = el.offsetHeight > 0 || el.offsetWidth > 0;
      const observer = new ResizeObserver(() => {
        const measure = () => {
          hasNonZeroSize = el.offsetHeight > 0 || el.offsetWidth > 0;
          setContentHeightState(el.offsetHeight);
          setContentWidthState(el.offsetWidth);
        };
        if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
        if (!hasNonZeroSize || resizeDelay <= 0) {
          measure();
        } else {
          resizeTimeoutRef.current = setTimeout(measure, resizeDelay);
        }
      });
      observer.observe(el);
      return () => {
        observer.disconnect();
        if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
      };
    }, [resizeDelay]);

    React.useEffect(
      () => () => {
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      },
      []
    );

    React.useEffect(() => {
      if (loading === false) setDLoading(false);
    }, [loading]);

    React.useEffect(() => {
      const el = elementRef.current;
      if (!el) return;
      // Measure here: the size state is still zero in this first pass.
      const count = calculateNumItemsInViewport(
        isHorizontal ? el.offsetWidth : el.offsetHeight,
        isHorizontal ? sizes.cols : sizes.rows
      );
      const tolerated = numToleratedItemsProp ?? Math.ceil(count / 2);
      const last = calculateLast(0, count, tolerated, isHorizontal);
      emitLazyLoad(0, Math.min(isHorizontal ? colTotalLen : items.length, last), true);
      // Run once on mount
    }, []);

    React.useEffect(() => {
      if (autoSize && !loading) {
        scheduleAutoSize();
      }
    }, [autoSize, loading, items.length, scheduleAutoSize]);

    React.useEffect(() => {
      const el = elementRef.current;
      if (autoSize || !autoSizedRef.current || !el) return;
      el.style.width = scrollWidth ?? "";
      el.style.height = scrollHeight ?? "";
      autoSizedRef.current = false;
    }, [autoSize, scrollWidth, scrollHeight]);

    const updateScrollRange = () => {
      const el = elementRef.current;
      if (!el) return false;
      const rawFirstRow = isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
      const rawFirstCol = isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
      const nextFirstRow = appendOnly ? Math.max(firstRowRef.current, rawFirstRow) : rawFirstRow;
      const nextFirstCol = appendOnly ? Math.max(firstColRef.current, rawFirstCol) : rawFirstCol;

      if (nextFirstRow === firstRowRef.current && nextFirstCol === firstColRef.current)
        return false;

      firstRowRef.current = nextFirstRow;
      firstColRef.current = nextFirstCol;
      setFirstRowState(nextFirstRow);
      setFirstColState(nextFirstCol);

      const nextLastRow = Math.min(
        items.length,
        calculateLast(nextFirstRow, numRowsInViewport, rowTolerated)
      );
      const nextLastCol = Math.min(
        colTotalLen,
        calculateLast(nextFirstCol, numColsInViewport, colTolerated, true)
      );

      if (onScrollIndexChange) {
        const prev = lastIndexRangeRef.current;
        if (
          !prev ||
          prev.firstRow !== nextFirstRow ||
          prev.lastRow !== nextLastRow ||
          prev.firstCol !== nextFirstCol ||
          prev.lastCol !== nextLastCol
        ) {
          lastIndexRangeRef.current = {
            firstRow: nextFirstRow,
            lastRow: nextLastRow,
            firstCol: nextFirstCol,
            lastCol: nextLastCol,
          };
          if (isBoth) {
            onScrollIndexChange({
              first: { rows: nextFirstRow, cols: nextFirstCol },
              last: { rows: nextLastRow, cols: nextLastCol },
            });
          } else {
            onScrollIndexChange({
              first: isHorizontal ? nextFirstCol : nextFirstRow,
              last: isHorizontal ? nextLastCol : nextLastRow,
            });
          }
        }
      }

      return emitLazyLoad(
        isHorizontal ? nextFirstCol : nextFirstRow,
        isHorizontal ? nextLastCol : nextLastRow,
        false
      );
    };

    const isNewPosition = () => {
      const el = elementRef.current;
      if (!el) return false;
      const row = isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
      const col = isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
      return appendOnly
        ? row > firstRowRef.current || col > firstColRef.current
        : row !== firstRowRef.current || col !== firstColRef.current;
    };

    const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
      onScroll?.(event);
      if (delay > 0) {
        if (showLoader && !loaderDisabled && isNewPosition()) setDLoading(true);
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
          const requested = updateScrollRange();
          if (!requested || loading === undefined) setDLoading(false);
        }, delay);
      } else {
        updateScrollRange();
      }
    };

    const showLoaderOverlay = !loaderDisabled && showLoader && Boolean(loading || dLoading);
    const loaderCount = Math.max(1, activeNumItemsInViewport || 1);

    const visibleStart = appendOnly ? 0 : activeFirst;
    const visibleItems = disabled
      ? items.map((value, index) => ({ index, value }))
      : isHorizontal && hasColumns
        ? items.map((value, index) => ({ index, value }))
        : Array.from({ length: Math.max(0, activeLast - visibleStart) }, (_, i) => ({
            index: visibleStart + i,
            // Grid rows given to a content template carry only the loaded columns.
            value:
              isBoth && !hasColumns && Array.isArray(items[visibleStart + i])
                ? (items[visibleStart + i] as unknown[]).slice(
                    appendOnly ? 0 : firstColState,
                    lastCol
                  )
                : items[visibleStart + i],
          }));

    const loadedColumns = columns
      ? disabled
        ? columns
        : isHorizontal || isBoth
          ? columns.slice(appendOnly ? 0 : firstColState, lastCol)
          : columns
      : undefined;

    const getItemOptions = (index: number): UScrollerItemOptions => ({
      index,
      count: items.length,
      first: index === 0,
      last: index === items.length - 1,
      even: index % 2 === 0,
      odd: index % 2 !== 0,
    });

    const getLoaderOptions = (index: number): UScrollerItemOptions => ({
      index,
      count: loaderCount,
      first: index === 0,
      last: index === loaderCount - 1,
      even: index % 2 === 0,
      odd: index % 2 !== 0,
      ...(isBoth ? { numCols: numColsInViewport } : {}),
    });

    const rootStyle: React.CSSProperties = {
      ...(scrollHeight && (isVertical || isBoth) ? { height: scrollHeight } : {}),
      ...(scrollWidth && (isHorizontal || isBoth) ? { width: scrollWidth } : {}),
      ...style,
    };

    const contentStyle: React.CSSProperties =
      disabled || inline
        ? {}
        : {
            transform: calculateContentTranslate(
              firstRowState,
              firstColState,
              sizes.rows,
              sizes.cols,
              orientation,
              appendOnly
            ),
          };

    const spacerStyle: React.CSSProperties = disabled
      ? {}
      : {
          ...(isVertical || isBoth ? { height: items.length * sizes.rows } : {}),
          ...(isHorizontal || isBoth ? { width: colTotalLen * sizes.cols } : {}),
        };

    const itemStyle: React.CSSProperties = isVertical
      ? sizes.rows
        ? { height: sizes.rows }
        : {}
      : isHorizontal
        ? sizes.cols
          ? { width: sizes.cols }
          : {}
        : {
            ...(sizes.rows ? { height: sizes.rows } : {}),
            ...(sizes.cols ? { width: sizes.cols } : {}),
          };

    const rootClass = [cx("root", { inline, orientation }), className].filter(Boolean).join(" ");

    return (
      <div
        ref={elementRef}
        {...mergeProps(
          {
            className: rootClass || undefined,
            style: Object.keys(rootStyle).length ? rootStyle : undefined,
            tabIndex,
            "data-num-items-in-viewport": activeNumItemsInViewport,
            "data-last": activeLast,
            "data-first": activeFirst,
            "aria-busy": loading ? "true" : undefined,
            onScroll: handleScroll,
          },
          rest,
          ptm("root")
        )}
      >
        {showLoaderOverlay ? (
          <div
            {...mergeProps(
              { className: cx("loader", { hasLoaderTemplate: Boolean(loaderTemplate) }) },
              ptm("loader")
            )}
          >
            {loaderTemplate ? (
              Array.from({ length: loaderCount }, (_, i) => (
                <React.Fragment key={i}>{loaderTemplate(getLoaderOptions(i))}</React.Fragment>
              ))
            ) : loadingIconTemplate ? (
              loadingIconTemplate()
            ) : (
              <span {...mergeProps({ className: cx("loadingIcon") }, ptm("loadingIcon"))} />
            )}
          </div>
        ) : null}
        <div
          data-u-scroller-content
          {...mergeProps(
            {
              className: cx("content", { loading: showLoaderOverlay }),
              style: contentStyle,
            },
            ptm("content")
          )}
        >
          {!showLoaderOverlay
            ? contentTemplate
              ? contentTemplate({
                  items: visibleItems,
                  getItemOptions,
                  getLoaderOptions,
                  itemSize,
                  loading: loading ?? false,
                  columns: loadedColumns,
                  contentStyle,
                  spacerStyle,
                  vertical: isVertical,
                  horizontal: isHorizontal,
                  both: isBoth,
                })
              : isBoth && !hasColumns
                ? (() => {
                    const rowStart = disabled || appendOnly ? 0 : firstRowState;
                    const rowEnd = disabled ? items.length : lastRow;
                    const colStart = disabled || appendOnly ? 0 : firstColState;
                    const rows: React.ReactNode[] = [];
                    for (let r = rowStart; r < rowEnd; r++) {
                      const rowData = items[r];
                      const cells = Array.isArray(rowData)
                        ? rowData.slice(colStart, disabled ? rowData.length : lastCol)
                        : [];
                      const rowKey = trackBy ? String(trackBy(r, rowData)) : String(r);
                      rows.push(
                        <div
                          key={rowKey}
                          data-u-scroller-row
                          {...mergeProps(
                            {
                              className: cx("row"),
                              style: sizes.rows ? { height: sizes.rows } : undefined,
                            },
                            ptm("row")
                          )}
                        >
                          {cells.map((cell, offset) => (
                            <div
                              key={colStart + offset}
                              data-u-scroller-item
                              {...mergeProps(
                                {
                                  className: cx("item"),
                                  style: {
                                    ...(sizes.rows ? { height: sizes.rows } : {}),
                                    ...(sizes.cols ? { width: sizes.cols } : {}),
                                  },
                                },
                                ptm("item")
                              )}
                            >
                              {String(cell)}
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return rows;
                  })()
                : visibleItems.map(({ index, value }) => {
                    const itemKey = trackBy ? String(trackBy(index, value)) : String(index);
                    return (
                      <div
                        key={itemKey}
                        data-u-scroller-item
                        {...mergeProps({ className: cx("item"), style: itemStyle }, ptm("item"))}
                      >
                        {String(value)}
                      </div>
                    );
                  })
            : null}
        </div>
        {showSpacer ? (
          <div {...mergeProps({ className: cx("spacer"), style: spacerStyle }, ptm("spacer"))} />
        ) : null}
      </div>
    );
  }
);
UScroller.displayName = "UScroller";
