import * as React from "react";
import {
  addClass,
  getHeight,
  getOffset,
  getOuterHeight,
  getOuterWidth,
  getWidth,
  removeClass,
} from "@ultimate/uix-utils";
import {
  createPassThrough,
  useComponentStyle,
  useMergeProps,
  useUltimateConfig,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { rippleStyleModule } from "./ripple-style";

export interface URipplePassThroughOptions {
  /** Attributes for the ink span. */
  root?: React.HTMLAttributes<HTMLSpanElement> | string;
}

/**
 * Props for `URipple`. `unstyled` and `dt` are excluded per ticket #267.
 */
export interface URippleProps {
  /** Optional class name merged onto the ink span. */
  className?: string;
  /** Pass-through attributes for the ink span (#167 R4). */
  pt?: PassThrough<URipplePassThroughOptions>;
  ptOptions?: PassThroughOptions;
}

export interface URippleRef {
  props: URippleProps;
  getInk: () => HTMLSpanElement | null;
  getTarget: () => HTMLElement | null;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Ripple` component (runtime
 * `React.memo(React.forwardRef(...))` shape per ADR-074). Renders an ink span
 * inside its parent host element when global `UltimateConfig.ripple` is
 * enabled, listens for `pointerdown` on the host, sizes/positions the ink from
 * host geometry, and clears `.u-ink-active` on `animationend`, 401ms timeout
 * fallback, or teardown.
 */
export const URipple = React.memo(
  React.forwardRef<URippleRef, URippleProps>(function URipple(props, ref) {
    const { className, pt, ptOptions } = props;
    const { ptm } = createPassThrough("ripple", { props: { pt, ptOptions } });
    const mergeProps = useMergeProps();
    const { ripple } = useUltimateConfig();
    const inkRef = React.useRef<HTMLSpanElement | null>(null);
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useComponentStyle("ripple", rippleStyleModule, !ripple);

    React.useImperativeHandle(ref, () => ({
      props,
      getInk: () => inkRef.current,
      getTarget: () => inkRef.current?.parentElement ?? null,
    }));

    React.useEffect(() => {
      if (!ripple) return undefined;

      const ink = inkRef.current;
      const target = ink?.parentElement;
      if (!ink || !target) return undefined;

      let addedHostClass = false;
      if (!target.classList.contains("u-ripple")) {
        addClass(target, "u-ripple");
        addedHostClass = true;
      }

      // React rewrites the whole class attribute when the host's className changes.
      const classObserver = new MutationObserver(() => {
        if (!target.classList.contains("u-ripple")) {
          addClass(target, "u-ripple");
          addedHostClass = true;
        }
      });
      classObserver.observe(target, { attributeFilter: ["class"] });

      const clearActive = () => {
        if (timeoutRef.current !== undefined) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = undefined;
        }
        removeClass(ink, "u-ink-active");
        ink.setAttribute("data-u-ink-active", "false");
      };

      const onPointerDown = (event: PointerEvent) => {
        if (getComputedStyle(ink).display === "none") return;

        clearActive();

        if (!getHeight(ink) && !getWidth(ink)) {
          const diameter = Math.max(getOuterWidth(target), getOuterHeight(target));
          ink.style.height = `${diameter}px`;
          ink.style.width = `${diameter}px`;
        }

        const offset = getOffset(target);
        const offsetLeft = typeof offset.left === "number" ? offset.left : 0;
        const offsetTop = typeof offset.top === "number" ? offset.top : 0;
        const x = event.pageX - offsetLeft - getWidth(ink) / 2;
        const y = event.pageY - offsetTop - getHeight(ink) / 2;

        ink.style.left = `${x}px`;
        ink.style.top = `${y}px`;

        addClass(ink, "u-ink-active");
        ink.setAttribute("data-u-ink-active", "true");

        timeoutRef.current = setTimeout(() => {
          removeClass(ink, "u-ink-active");
          ink.setAttribute("data-u-ink-active", "false");
          timeoutRef.current = undefined;
        }, 401);
      };

      const onAnimationEnd = () => {
        clearActive();
      };

      target.addEventListener("pointerdown", onPointerDown);
      ink.addEventListener("animationend", onAnimationEnd);

      return () => {
        classObserver.disconnect();
        clearActive();
        target.removeEventListener("pointerdown", onPointerDown);
        ink.removeEventListener("animationend", onAnimationEnd);
        if (addedHostClass) {
          removeClass(target, "u-ripple");
        }
      };
    }, [ripple]);

    if (!ripple) {
      return null;
    }

    return (
      <span
        ref={inkRef}
        {...mergeProps(
          {
            role: "presentation",
            "aria-hidden": true,
            className: className ? `u-ink ${className}` : "u-ink",
            "data-u-ink": "true",
            "data-u-ink-active": "false",
          },
          ptm("root")
        )}
      />
    );
  })
);

URipple.displayName = "URipple";
