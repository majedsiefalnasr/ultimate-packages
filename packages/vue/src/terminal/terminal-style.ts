import { style as css } from "@ultimate/uix-styles/terminal";

/**
 * Ultimate-owned adaptation of PrimeVue's `Terminal` style (see
 * `.vendor-extracted/vue/terminal/style/TerminalStyle.js`), shaped to
 * match `createBaseComponent`'s `styleModule: {css, classes}` contract; the CSS
 * comes from `@ultimate/uix-styles/terminal` (ADR-082).
 * The mapping of that CSS onto this component's DOM (GAP-064 G3-A) is
 * `packages/themes/test/utils/g3a-port.mjs`.
 */
const classes = {
  root: "u-terminal u-component",
  welcomeMessage: "u-terminal-welcome-message",
  commandList: "u-terminal-command-list",
  command: "u-terminal-command",
  promptLabel: "u-terminal-prompt-label",
  commandValue: "u-terminal-command-value",
  commandResponse: "u-terminal-command-response",
  prompt: "u-terminal-prompt",
  promptValue: "u-terminal-prompt-value",
};

/** `createBaseComponent`-shaped style module for `UTerminal`. */
export const terminalStyleModule = { css, classes };
