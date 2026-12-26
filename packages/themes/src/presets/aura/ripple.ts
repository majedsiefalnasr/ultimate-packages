import type { ComponentTokens } from "../../contract";

/**
 * Ultimate Aura-derived ripple component tokens.
 *
 * Adapted from `@primeuix/themes@2.0.3` Aura preset ripple module
 * (`dist/aura/ripple/index.mjs`, documented in
 * `docs/prime-reference/components/ripple.md:100-101`).
 */
export interface RippleColorSchemeTokens {
  root?: {
    background?: string;
  };
}

export const ripple: ComponentTokens<RippleColorSchemeTokens> = {
  colorScheme: {
    light: {
      root: {
        background: "rgba(0,0,0,0.1)",
      },
    },
    dark: {
      root: {
        background: "rgba(255,255,255,0.3)",
      },
    },
  },
};
