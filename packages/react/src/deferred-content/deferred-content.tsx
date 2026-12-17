import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";

export interface UDeferredContentProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onLoad" | "children"
> {
  children?: React.ReactNode;
  /** Runs once, when the content loads. */
  onLoad?: () => void;
  className?: string;
  /** Accepted for API parity with Vue; Prime ships no stylesheet, so it changes nothing. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

export interface UDeferredContentRef {
  props: UDeferredContentProps;
  /** The mounted root element. */
  getElement: () => HTMLDivElement | null;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `DeferredContent` (real source:
 * `components/lib/deferredcontent/DeferredContent.js`). Same trigger rule as
 * Prime: on mount, and on each window `scroll` until it fires, the children
 * load once the root's top edge is at or above the bottom of the viewport
 * (`document.documentElement.clientHeight >= rect.top`). A root that is
 * already above the viewport therefore loads at once, and a scroll inside a
 * nested scroller never triggers it. Loading is one-way.
 *
 * Prime has no stylesheet for this component, so `unstyled` is accepted for
 * API parity with Vue (ADR-085) and changes nothing. There is no per-instance
 * `dt` in React (ADR-085).
 */
export const UDeferredContent = React.forwardRef<UDeferredContentRef, UDeferredContentProps>(
  function UDeferredContent(props, ref) {
    const { children, onLoad, className, unstyled, pt, ptOptions, ...rest } = props;
    const [loaded, setLoaded] = React.useState(false);
    const elementRef = React.useRef<HTMLDivElement>(null);
    const loadedRef = React.useRef(false);
    const onLoadRef = React.useRef(onLoad);
    onLoadRef.current = onLoad;

    useComponentBase({
      componentName: "deferred-content",
      styleModule: { css: "", classes: {} },
      unstyled,
    });
    const { ptm } = createPassThrough("deferred-content", {
      props: { ...props, pt, ptOptions },
      state: { loaded },
    });
    const mergeProps = useMergeProps();

    React.useImperativeHandle(ref, () => ({ props, getElement: () => elementRef.current }));

    React.useEffect(() => {
      const shouldLoad = (): boolean => {
        const el = elementRef.current;
        if (loadedRef.current || !el) return false;
        return document.documentElement.clientHeight >= el.getBoundingClientRect().top;
      };
      const load = (): void => {
        loadedRef.current = true;
        setLoaded(true);
        onLoadRef.current?.();
      };
      const onScroll = (): void => {
        if (shouldLoad()) {
          window.removeEventListener("scroll", onScroll);
          load();
        }
      };

      if (loadedRef.current) return;
      if (shouldLoad()) {
        load();
        return;
      }
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
      <div ref={elementRef} {...mergeProps({ className }, rest, ptm("root"))}>
        {loaded && children}
      </div>
    );
  }
);
