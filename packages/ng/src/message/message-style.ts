/**
 * Ultimate-owned adaptation of PrimeNG's `MessageStyle` (see
 * `.vendor-extracted/ng/message/style/messagestyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. The CSS is
 * shared through `@ultimate/uix-styles/message` (ADR-082).
 */
import { style as css } from "@ultimate/uix-styles/message";

const classes = {
  root: (params?: Record<string, unknown>) => [
    "u-message u-component",
    `u-message-${(params?.["severity"] as string) ?? "info"}`,
  ],
  contentWrapper: "u-message-content-wrapper",
  content: "u-message-content",
  icon: "u-message-icon",
  text: "u-message-text",
  closeButton: "u-message-close-button",
  closeIcon: "u-message-close-icon",
};

/** `UBaseComponent`-shaped style module for `UMessage`. */
export const messageStyleModule = { css, classes };
