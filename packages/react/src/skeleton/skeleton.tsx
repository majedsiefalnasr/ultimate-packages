import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { skeletonStyleModule } from "./skeleton-style";

export interface USkeletonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  shape?: "rectangle" | "circle";
  animation?: "wave" | "none";
  borderRadius?: string;
  size?: string;
  width?: string;
  height?: string;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Skeleton` component (real
 * source: `components/lib/skeleton/Skeleton.js`/`SkeletonBase.js`).
 * Confirmed against real source: extends the bare `ComponentBase` tier (no
 * CVA) — a pure placeholder/display component with an empty body, sized via
 * inline `width`/`height`/`size`/`borderRadius` styles and an `animation`/
 * `shape` class toggle. Remaining props (`id`, `style`, `aria-*`, `data-*`,
 * events) go to the root element.
 *
 * Renders no `children`: the type omits them and untyped ones are dropped.
 */
export const USkeleton = React.forwardRef<HTMLDivElement, USkeletonProps>(
  function USkeleton(props, ref) {
    const {
      shape = "rectangle",
      animation = "wave",
      borderRadius,
      size,
      width = "100%",
      height = "1rem",
      className,
      unstyled,
      pt,
      ptOptions,
      style,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "skeleton",
      styleModule: skeletonStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("skeleton", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();

    const containerStyle: React.CSSProperties = size
      ? { width: size, height: size, borderRadius }
      : { width, height, borderRadius };
    const rootPt = ptm("root");
    // `useMergeProps` replaces `style`, so a `pt` style is merged here to keep the sizing.
    const rootStyle = { ...containerStyle, ...style, ...(rootPt?.style as React.CSSProperties) };

    return (
      <div
        ref={ref}
        {...mergeProps(
          {
            className: [cx("root", { shape, animation }), className].filter(Boolean).join(" "),
            "aria-hidden": true,
          },
          rest,
          rootPt,
          { style: rootStyle, children: undefined }
        )}
      />
    );
  }
);
