/**
 * Ultimate-owned adaptation of PrimeReact's `Terminal` style (real source:
 * `components/lib/terminal/TerminalBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. No
 * `@ultimate/uix-styles/terminal` entry exists yet, so `css`/`classes` are
 * authored locally (same precedent as `messageStyleModule`). The css reads the
 * Aura `terminal` tokens (ADR-067).
 */
const css = /*css*/ `
.u-terminal{display: block;height: dt('terminal.height');overflow: auto;background: dt('terminal.background');color: dt('terminal.color');border: 1px solid dt('terminal.border.color');padding: dt('terminal.padding');border-radius: dt('terminal.border.radius');}
.u-terminal-container{display: flex;align-items: center;}
.u-terminal-command-text{flex: 1 1 auto;border: 0 none;background: transparent;color: inherit;padding: 0;outline: 0 none;font-family: inherit;font-feature-settings: inherit;font-size: 1rem;}
.u-terminal-prompt{margin-inline-end: dt('terminal.prompt.gap');}
.u-terminal-response{margin: dt('terminal.command.response.margin');white-space: pre-wrap;}
.u-terminal-welcome-message{margin-bottom: 0.5rem;}
.u-terminal-command{display: block;margin-bottom: 0.25rem;}
`;

const classes = {
  root: "u-terminal u-component",
  welcomeMessage: "u-terminal-welcome-message",
  content: "u-terminal-content",
  command: "u-terminal-command",
  response: "u-terminal-response",
  prompt: "u-terminal-prompt",
  container: "u-terminal-container",
  commandText: "u-terminal-command-text",
};

/** `useComponentBase`-shaped style module for `UTerminal`. */
export const terminalStyleModule = { css, classes };
