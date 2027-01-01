/**
 * Ultimate-owned adaptation of PrimeReact's `BlockUIBase` style (see
 * `.vendor-extracted/react/blockui/BlockUIBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. No
 * `@ultimate/uix-styles/block-ui` entry exists yet, so `css`/`classes` are
 * authored locally (same precedent as `contextMenuStyleModule`). The css
 * reads the Aura `mask` and `blockui` tokens through `dt()` (ADR-067) and
 * gives the non-fullscreen mask its own-region geometry.
 */
const css = /*css*/ `
.u-blockui-mask{background: dt('mask.background');color: dt('mask.color');position: fixed;top: 0;left: 0;width: 100%;height: 100%;}
.u-blockui-container{position: relative;}
.u-blockui-mask{border-radius: dt('blockui.border.radius');}
.u-blockui-mask{position: absolute;}
.u-blockui-mask.u-blockui-mask-document{position: fixed;}
.u-blockui-mask{display: flex;align-items: center;justify-content: center;}
`;

const classes = {
  root: () => ["u-blockui-container"],
  mask: (params: { fullScreen?: boolean; leaving?: boolean } = {}) => [
    "u-blockui-mask",
    { "u-blockui-mask-document": params.fullScreen },
    // Enter/leave motion comes from the shared base styles (`@ultimate/uix-styles/base`).
    params.leaving ? "u-overlay-mask-leave-active" : "u-overlay-mask-enter-active",
  ],
};

/** `useComponentBase`-shaped style module for `UBlockUI`. */
export const blockUiStyleModule = { css, classes };
