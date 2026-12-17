import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { dataScrollerStyleModule } from "./data-scroller-style";

export interface UDataScrollerLazyLoadEvent {
  first: number;
  rows: number;
}

export interface UDataScrollerRef {
  load: () => void;
  reset: () => void;
  /** The root element. */
  getElement: () => HTMLDivElement | null;
  /** The scrolling content element (the one that holds the list). */
  getContent: () => HTMLDivElement | null;
  /** The props the component was rendered with. */
  props: UDataScrollerProps;
}

export interface UDataScrollerProps<T = unknown> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> {
  value?: T[] | null;
  rows?: number;
  /** Scrolls the content element instead of the window. */
  inline?: boolean;
  lazy?: boolean;
  /** Turns off the scroll listener; call `load()` from the ref instead. */
  loader?: boolean;
  buffer?: number;
  /** Height of the scrolling content in inline mode. */
  scrollHeight?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  /** Renders one item. When omitted the item itself is rendered. */
  itemTemplate?: (item: T, index: number) => React.ReactNode;
  /** A node, or a function returning one, shown when no item is rendered. */
  emptyMessage?: React.ReactNode | ((props: UDataScrollerProps<T>) => React.ReactNode);
  onLazyLoad?: (event: UDataScrollerLazyLoadEvent) => void;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, header, content, list, item, emptyMessage, footer. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/** Largest document height, as PrimeReact measures it for the window-scroll threshold. */
const getDocumentHeight = (): number => {
  const { body, documentElement: el } = document;
  return Math.max(
    body.scrollHeight,
    el.scrollHeight,
    body.offsetHeight,
    el.offsetHeight,
    body.clientHeight,
    el.clientHeight
  );
};

/**
 * Ultimate-owned adaptation of PrimeReact's `DataScroller` component (real
 * source: `components/lib/datascroller/DataScroller.js`). Loads items in
 * `rows`-sized windows as the user scrolls (the window, or the content element
 * with `inline`). Loaded items accumulate; there is no virtualization (see
 * `UScroller` for that). Renders a semantic `ul`/`li` list between optional
 * header and footer regions. Replacing `value` restarts at the first window
 * (eager mode). With `loader`, no scroll listener is attached and the host
 * calls `load()` through the ref. Remaining props (`id`, `style`, `aria-*`,
 * `data-*`, events) go to the root element.
 */
export const UDataScroller = React.forwardRef<UDataScrollerRef, UDataScrollerProps>(
  function UDataScroller(props, ref) {
    const {
      value,
      rows = 0,
      inline = false,
      lazy = false,
      loader = false,
      buffer = 0.9,
      scrollHeight,
      header,
      footer,
      itemTemplate,
      emptyMessage,
      onLazyLoad,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "data-scroller",
      styleModule: dataScrollerStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("data-scroller", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();

    // Eager mode starts with the first window already rendered, so the first
    // paint (and server output) shows the items rather than the empty message.
    const [windowEnd, setWindowEnd] = React.useState(() =>
      lazy ? 0 : Math.min(rows, value?.length ?? 0)
    );
    const hasLoadedInitial = React.useRef(false);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);

    const total = value?.length ?? 0;
    const dataToRender = lazy ? (value ?? []) : (value ?? []).slice(0, windowEnd);

    // The first call (the mount effect) fills the initial window; later calls
    // (scroll or the ref's `load()`) advance it by `rows`.
    const load = React.useCallback(() => {
      const first = hasLoadedInitial.current ? windowEnd : 0;
      const nextWindowEnd = first + rows;
      hasLoadedInitial.current = true;
      if (lazy) {
        onLazyLoad?.({ first, rows });
        setWindowEnd(nextWindowEnd);
      } else if (first < total) {
        setWindowEnd(Math.min(nextWindowEnd, total));
      }
    }, [windowEnd, rows, lazy, onLazyLoad, total]);

    const reset = React.useCallback(() => {
      setWindowEnd(0);
      hasLoadedInitial.current = false;
      load();
    }, [load]);

    React.useImperativeHandle(
      ref,
      () => ({
        load,
        reset,
        getElement: () => rootRef.current,
        getContent: () => contentRef.current,
        props,
      }),
      [load, reset, props]
    );

    React.useEffect(() => {
      load();
    }, []);

    // Eager mode: a replaced dataset restarts at the first window.
    const previousValue = React.useRef(value);
    React.useEffect(() => {
      if (previousValue.current === value) return;
      previousValue.current = value;
      if (lazy) return;
      hasLoadedInitial.current = true;
      setWindowEnd(Math.min(rows, value?.length ?? 0));
    }, [value, lazy, rows]);

    React.useEffect(() => {
      if (loader) return;
      const target: HTMLElement | Window | null = inline ? contentRef.current : window;
      if (!target) return;
      const handleScroll = () => {
        // Same threshold as PrimeReact: scroll offset >= height * buffer - viewport height (documentElement.clientHeight for the window).
        if (inline && contentRef.current) {
          const el = contentRef.current;
          if (el.scrollTop >= el.scrollHeight * buffer - el.clientHeight) load();
        } else if (
          window.scrollY >=
          getDocumentHeight() * buffer - document.documentElement.clientHeight
        ) {
          load();
        }
      };
      target.addEventListener("scroll", handleScroll);
      return () => target.removeEventListener("scroll", handleScroll);
    }, [loader, inline, buffer, load]);

    const resolvedEmpty = typeof emptyMessage === "function" ? emptyMessage(props) : emptyMessage;

    return (
      <div
        ref={rootRef}
        {...mergeProps(
          { className: [cx("root"), className].filter(Boolean).join(" ") },
          rest,
          ptm("root")
        )}
      >
        {header && <div {...mergeProps({ className: cx("header") }, ptm("header"))}>{header}</div>}
        <div
          ref={contentRef}
          {...mergeProps(
            {
              className: cx("content"),
              style: inline && scrollHeight ? { maxHeight: scrollHeight } : undefined,
            },
            ptm("content")
          )}
        >
          <ul {...mergeProps({ className: cx("list") }, ptm("list"))}>
            {dataToRender.map((item, index) => (
              <li key={index} {...mergeProps({ className: cx("item") }, ptm("item"))}>
                {itemTemplate ? itemTemplate(item, index) : (item as React.ReactNode)}
              </li>
            ))}
            {dataToRender.length === 0 && (
              <li {...mergeProps({ className: cx("emptyMessage") }, ptm("emptyMessage"))}>
                {resolvedEmpty || "No records found"}
              </li>
            )}
          </ul>
        </div>
        {footer && <div {...mergeProps({ className: cx("footer") }, ptm("footer"))}>{footer}</div>}
      </div>
    );
  }
);
