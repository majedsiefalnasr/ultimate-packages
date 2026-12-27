/**
 * Ultimate-owned adaptation of PrimeReact's `Skeleton` style (real source:
 * `components/lib/skeleton/SkeletonBase.js`),
 * shaped to match `useComponentBase`'s `styleModule: {css, classes}` contract.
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

/** `useComponentBase`-shaped style module for `USkeleton`. */
export const skeletonStyleModule = { css, classes };
