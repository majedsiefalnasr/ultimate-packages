import { style as sharedCss } from "@ultimate/uix-styles/inplace";

/**
 * Ultimate-owned adaptation of PrimeReact's `Inplace` style, shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. Uses the shared
 * `@ultimate/uix-styles/inplace` structural CSS (Aura `inplace` tokens, ADR-082,
 * ADR-112) and appends only the layout rules for React's built-in close button.
 */
const css = /*css*/ `${sharedCss}
.u-inplace-closable .u-inplace-content{display: inline-flex;align-items: center;gap: 0.5rem;}
.u-inplace-content-close{cursor: pointer;display: inline-flex;align-items: center;justify-content: center;border: 1px solid transparent;background: transparent;color: inherit;padding: dt('inplace.padding');border-radius: dt('inplace.border.radius');transition: background dt('inplace.transition.duration'), color dt('inplace.transition.duration'), outline-color dt('inplace.transition.duration'), box-shadow dt('inplace.transition.duration');}
.u-inplace-content-close:not(:disabled):hover{background: dt('inplace.display.hover.background');color: dt('inplace.display.hover.color');}
.u-inplace-content-close:focus-visible{box-shadow: dt('inplace.focus.ring.shadow');outline: dt('inplace.focus.ring.width') dt('inplace.focus.ring.style') dt('inplace.focus.ring.color');outline-offset: dt('inplace.focus.ring.offset');}
`;

const classes = {
  root: (params?: Record<string, unknown>) => [
    "u-inplace u-component",
    { "u-inplace-closable": Boolean(params?.["closable"]) },
  ],
  display: "u-inplace-display",
  content: "u-inplace-content",
  closeButton: "u-inplace-content-close",
};

/** `useComponentBase`-shaped style module for `UInplace`. */
export const inplaceStyleModule = { css, classes };
