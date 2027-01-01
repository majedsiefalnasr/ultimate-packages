import { style as css } from "@ultimate/uix-styles/terminal";

/**
 * Ultimate-owned adaptation of PrimeReact's `Terminal` style (real source:
 * `components/lib/terminal/TerminalBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract; the CSS comes
 * from `@ultimate/uix-styles/terminal` (ADR-082), shared with Angular and Vue.
 * Class names use the canonical `.u-terminal-*` DOM selectors so all three
 * frameworks share one stylesheet; pass-through (`pt`) section names remain
 * PrimeReact's (`root`, `welcomeMessage`, `content`, `commands`, `prompt`,
 * `command`, `response`, `container`, `commandText`).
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

/** `useComponentBase`-shaped style module for `UTerminal`. */
export const terminalStyleModule = { css, classes };
