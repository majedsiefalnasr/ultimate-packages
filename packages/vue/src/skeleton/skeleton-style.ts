/**
 * Ultimate-owned adaptation of PrimeVue's `Skeleton` style (see
 * `.vendor-extracted/vue/skeleton/style/SkeletonStyle.js`),
 * shaped to match `createBaseComponent`'s `styleModule: {css, classes}` contract.
 * The structural CSS is shared through `@ultimate/uix-styles/skeleton`
 * (ADR-082).
 */
import { style as css } from "@ultimate/uix-styles/skeleton";

const classes = {
  root: (params?: Record<string, unknown>) =>
    [
      "u-skeleton u-component",
      params?.["shape"] === "circle" ? "u-skeleton-circle" : "",
      params?.["animation"] === "wave" ? "u-skeleton-wave" : "",
    ]
      .filter(Boolean)
      .join(" "),
};

/** `createBaseComponent`-shaped style module for `USkeleton`. */
export const skeletonStyleModule = { css, classes };
