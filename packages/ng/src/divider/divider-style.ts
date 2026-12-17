/**
 * Ultimate-owned adaptation of PrimeNG's `DividerStyle` (see
 * `.vendor-extracted/ng/divider/style/dividerstyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. No
 * `@ultimate/uix-styles/divider` entry exists yet, so `css`/`classes` are
 * authored locally (same precedent as `cardStyleModule`).
 * GAP-064 G3-B: the css below is the applicable @primeuix/styles 2.0.3 structural CSS mapped to this component's DOM (see packages/themes/test/utils/g3b-port.mjs).
 */
const css = /*css*/ `
.u-divider-horizontal{display: flex;width: 100%;position: relative;align-items: center;margin: dt('divider.horizontal.margin');padding: dt('divider.horizontal.padding');}
.u-divider-horizontal:before{position: absolute;display: block;inset-block-start: 50%;inset-inline-start: 0;width: 100%;content: '';border-block-start: 1px solid dt('divider.border.color');}
.u-divider-horizontal .u-divider-content{padding: dt('divider.horizontal.content.padding');}
.u-divider-vertical{min-height: 100%;display: flex;position: relative;justify-content: center;margin: dt('divider.vertical.margin');padding: dt('divider.vertical.padding');}
.u-divider-vertical:before{position: absolute;display: block;inset-block-start: 0;inset-inline-start: 50%;height: 100%;content: '';border-inline-start: 1px solid dt('divider.border.color');}
.u-divider.u-divider-vertical .u-divider-content{padding: dt('divider.vertical.content.padding');}
.u-divider-content{z-index: 1;background: dt('divider.content.background');color: dt('divider.content.color');}
.u-divider-solid.u-divider-horizontal:before{border-block-start-style: solid;}
.u-divider-solid.u-divider-vertical:before{border-inline-start-style: solid;}
.u-divider-dashed.u-divider-horizontal:before{border-block-start-style: dashed;}
.u-divider-dashed.u-divider-vertical:before{border-inline-start-style: dashed;}
.u-divider-dotted.u-divider-horizontal:before{border-block-start-style: dotted;}
.u-divider-dotted.u-divider-vertical:before{border-inline-start-style: dotted;}
.u-divider-left:dir(rtl), .u-divider-right:dir(rtl){flex-direction: row-reverse;}
`;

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
