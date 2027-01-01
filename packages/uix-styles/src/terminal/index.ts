/**
 * Terminal structural CSS: a copy of `@primeuix/styles` 2.0.3's terminal with
 * selectors adapted to Ultimate's DOM (GAP-064 G3-A mapping,
 * `packages/themes/test/utils/g3a-port.mjs`, plus PX-A5 retained rules).
 * Shared by the Angular, React and Vue terminal style modules (ADR-082).
 */
export const style = /*css*/ `
.u-terminal{display: block;height: dt('terminal.height');overflow: auto;background: dt('terminal.background');color: dt('terminal.color');border: 1px solid dt('terminal.border.color');padding: dt('terminal.padding');border-radius: dt('terminal.border.radius');}
.u-terminal-prompt{display: flex;align-items: center;}
.u-terminal-prompt-value{flex: 1 1 auto;border: 0 none;background: transparent;color: inherit;padding: 0;outline: 0 none;font-family: inherit;font-feature-settings: inherit;font-size: 1rem;}
.u-terminal-prompt-label{margin-inline-end: dt('terminal.prompt.gap');}
.u-terminal-command-response{margin: dt('terminal.command.response.margin');}
.u-terminal-welcome-message{margin-bottom: 0.5rem;}
.u-terminal-command{display: block;margin-bottom: 0.25rem;}
`;
