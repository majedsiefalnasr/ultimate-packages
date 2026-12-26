/**
 * Ultimate-owned adaptation of PrimeNG's `DividerStyle` (see
 * `.vendor-extracted/ng/divider/style/dividerstyle.ts`), shaped to match
 * the `{css, classes}` style module contract. The CSS is shared through
 * `@ultimate/uix-styles/divider` (ADR-082); `classes` is per framework.
 */
import { style as css } from "@ultimate/uix-styles/divider";

const classes = {
  root: (params?: Record<string, unknown>) => {
    const layout = params?.["layout"] === "vertical" ? "vertical" : "horizontal";
    const type = (params?.["type"] as string | undefined) ?? "solid";
    const align = params?.["align"] as string | null | undefined;
    const horizontal = layout === "horizontal";
    return [
      "u-divider u-component",
      `u-divider-${layout}`,
      `u-divider-${type}`,
      {
        "u-divider-left": horizontal && (!align || align === "left"),
        "u-divider-center": horizontal ? align === "center" : !align || align === "center",
        "u-divider-right": horizontal && align === "right",
        "u-divider-top": !horizontal && align === "top",
        "u-divider-bottom": !horizontal && align === "bottom",
      },
    ];
  },
  content: "u-divider-content",
};

/** Position of the rule's content: Prime's `inlineStyles.root` as a plain object. */
export function dividerRootStyle(
  layout: string | undefined,
  align: string | null | undefined
): Record<string, string> | undefined {
  if (layout === "vertical") {
    const alignItems =
      !align || align === "center"
        ? "center"
        : align === "top"
          ? "flex-start"
          : align === "bottom"
            ? "flex-end"
            : null;
    return alignItems ? { alignItems } : undefined;
  }
  const justifyContent =
    !align || align === "center"
      ? "center"
      : align === "left"
        ? "flex-start"
        : align === "right"
          ? "flex-end"
          : null;
  return justifyContent ? { justifyContent } : undefined;
}

/** `UBaseComponent`-shaped style module for `UDivider`. */
export const dividerStyleModule = { css, classes };
