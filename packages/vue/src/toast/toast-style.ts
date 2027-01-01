import { style as css } from "@ultimate/uix-styles/toast";

const classes = {
  root: (params?: Record<string, unknown>) =>
    ["u-toast u-component", `u-toast-${(params?.["position"] as string) ?? "top-right"}`].join(" "),
  message: (params?: Record<string, unknown>) =>
    ["u-toast-message", `u-toast-message-${(params?.["severity"] as string) ?? "info"}`].join(" "),
  messageContent: "u-toast-message-content",
  messageText: "u-toast-message-text",
  summary: "u-toast-summary",
  detail: "u-toast-detail",
  closeButton: "u-toast-close-button",
};

/** `createBaseComponent`-shaped style module for `UToast` using shared `@ultimate/uix-styles/toast` (ADR-082). */
export const toastStyleModule = { css, classes };
