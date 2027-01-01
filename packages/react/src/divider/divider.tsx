import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { dividerRootStyle, dividerStyleModule } from "./divider-style";

export interface UDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  layout?: "horizontal" | "vertical";
  /** Border style of the rule. */
  type?: "solid" | "dashed" | "dotted";
  /** Position of the content along the rule: left/center/right when horizontal, top/center/bottom when vertical. */
  align?: "left" | "center" | "right" | "top" | "bottom";
  children?: React.ReactNode;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, content. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Divider` component (real
 * source: `components/lib/divider/Divider.js`). Separates content with a
 * horizontal or vertical rule, with an optional label on the rule — matching
 * real source's own `layout`/`type`/`align` shape. `type` picks a solid,
 * dashed or dotted rule and `align` positions the label (`left`/`center`/
 * `right` horizontally, `top`/`center`/`bottom` vertically). Like Prime, the
 * content wrapper is always rendered, even without children. Remaining props
 * (`id`, `style`, `aria-*`, `data-*`, events) go to the root element.
 */
export const UDivider = React.forwardRef<HTMLDivElement, UDividerProps>(
  function UDivider(props, ref) {
    const {
      layout = "horizontal",
      type = "solid",
      align,
      children,
      className,
      unstyled,
      pt,
      ptOptions,
      style,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "divider",
      styleModule: dividerStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("divider", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();
    const dataP = [align, layout, type].filter(Boolean).join(" ");

    return (
      <div
        ref={ref}
        {...mergeProps(
          {
            style: { ...dividerRootStyle(layout, align), ...style },
            className: [cx("root", { layout, type, align }), className].filter(Boolean).join(" "),
            "aria-orientation": layout,
            role: "separator",
            "data-p": dataP,
          },
          rest,
          ptm("root")
        )}
      >
        <div {...mergeProps({ className: cx("content"), "data-p": dataP }, ptm("content"))}>
          {children}
        </div>
      </div>
    );
  }
);
