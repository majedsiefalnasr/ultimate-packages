import { style as tagStyle } from "@ultimate/uix-styles/tag";

/**
 * Ultimate-owned adaptation of PrimeReact's `Tag` style (real source:
 * `components/lib/tag/TagBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. The structural CSS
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
    ]
      .filter(Boolean)
      .join(" "),
  icon: "u-tag-icon",
  label: "u-tag-label",
};

/** `useComponentBase`-shaped style module for `UTag`. */
export const tagStyleModule = { css, classes };
