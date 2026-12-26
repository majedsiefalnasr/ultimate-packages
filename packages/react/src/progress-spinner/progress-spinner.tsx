import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { progressSpinnerStyleModule } from "./progress-spinner-style";

export interface UProgressSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  strokeWidth?: string;
  fill?: string;
  animationDuration?: string;
  ariaLabel?: string;
  className?: string;
  /** Drops the component classes and styles (ADR-085). */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, spin, circle. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

export interface UProgressSpinnerRef {
  props: UProgressSpinnerProps;
  /** The mounted root element. */
  getElement: () => HTMLDivElement | null;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `ProgressSpinner` component
 * (real source: `components/lib/progressspinner/ProgressSpinner.js`).
 * Confirmed against real source (all 3 frameworks): extends the bare
 * `ComponentBase` tier (no CVA) — a purely visual, indeterminate SVG-circle
 * spinner with a configurable stroke width, fill, and animation duration.
 * No determinate/indeterminate mode distinction exists in real source
 * (unlike `ProgressBar`) — it is always an indeterminate busy indicator.
 *
 * Remaining native attributes (`id`, `style`, `aria-*`, `data-*`, events)
 * forward to the root element. `ariaLabel` takes precedence over a native
 * `aria-label` attribute when both are provided. There is no per-instance
 * `dt` in React (ADR-085).
 */
export const UProgressSpinner = React.forwardRef<UProgressSpinnerRef, UProgressSpinnerProps>(
  function UProgressSpinner(props, ref) {
    const {
      strokeWidth = "2",
      fill = "none",
      animationDuration = "2s",
      ariaLabel,
      "aria-label": nativeAriaLabel,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const elementRef = React.useRef<HTMLDivElement>(null);
    const { cx } = useComponentBase({
      componentName: "progress-spinner",
      styleModule: progressSpinnerStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("progress-spinner", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();
    const rootPt = ptm("root");
    const spinPt = ptm("spin");
    const circlePt = ptm("circle");
    const mergedRootStyle: React.CSSProperties | undefined =
      rest.style || rootPt.style
        ? { ...rest.style, ...(rootPt.style as React.CSSProperties | undefined) }
        : undefined;
    const mergedSpinStyle: React.CSSProperties = {
      animationDuration,
      ...(spinPt.style as React.CSSProperties | undefined),
    };

    React.useImperativeHandle(ref, () => ({
      props,
      getElement: () => elementRef.current,
    }));

    return (
      <div
        ref={elementRef}
        {...mergeProps(
          {
            className: [cx("root"), className].filter(Boolean).join(" ") || undefined,
            role: "progressbar",
            "aria-busy": "true",
            "aria-label": ariaLabel ?? nativeAriaLabel,
          },
          rest,
          rootPt,
          mergedRootStyle ? { style: mergedRootStyle } : undefined
        )}
      >
        <svg
          {...mergeProps(
            {
              className: cx("spin"),
              viewBox: "25 25 50 50",
            },
            spinPt,
            { style: mergedSpinStyle }
          )}
        >
          <circle
            {...mergeProps(
              {
                className: cx("circle"),
                cx: "50",
                cy: "50",
                r: "20",
                fill,
                strokeWidth,
                strokeMiterlimit: "10",
              },
              circlePt
            )}
          />
        </svg>
      </div>
    );
  }
);
