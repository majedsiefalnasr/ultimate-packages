import { style as tagStyle } from "@ultimate/uix-styles/tag";

/**
 * Ultimate-owned adaptation of PrimeNG's `TagStyle` (see
 * `.vendor-extracted/ng/tag/style/tagstyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. The structural CSS
 * is the shared `@ultimate/uix-styles/tag` module (ADR-082), so it reads the
 * Aura `tag` tokens and is the same in all three frameworks.
 */
const css = /*css*/ `
    ${tagStyle}
`;

const classes = {
  root: (params?: Record<string, unknown>) =>
    [
      "u-tag u-component",
      params?.["rounded"] ? "u-tag-rounded" : "",
      params?.["severity"] ? `u-tag-${params["severity"] as string}` : "",
    ].filter(Boolean),
  icon: "u-tag-icon",
  label: "u-tag-label",
};

/** `UBaseComponent`-shaped style module for `UTag`. */
export const tagStyleModule = { css, classes };
