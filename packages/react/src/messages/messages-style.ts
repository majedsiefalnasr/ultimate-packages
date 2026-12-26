/**
 * Ultimate-owned adaptation of PrimeReact's `MessagesBase` CSS and class map
 * (source: `primereact-10.9.9:components/lib/messages/MessagesBase.js`).
 * Uses `u-message*` classes and `--u-message-*` custom properties matching
 * `UMessage` (`packages/react/src/message/message-style.ts`).
 */
const css = /*css*/ `
.u-messages {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.u-message {
  display: block;
  border-radius: 6px;
}
.u-message-wrapper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
}
.u-message-icon {
  flex-shrink: 0;
}
.u-message-summary {
  font-weight: 600;
  font-size: 0.875rem;
}
.u-message-detail {
  font-size: 0.875rem;
}
.u-message-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  margin-inline-start: auto;
  overflow: hidden;
  position: relative;
  color: inherit;
}
.u-message-info {
  background: var(--u-message-info-bg, #dbeafe);
  color: var(--u-message-info-color, #1e3a8a);
}
.u-message-success {
  background: var(--u-message-success-bg, #dcfce7);
  color: var(--u-message-success-color, #14532d);
}
.u-message-warn {
  background: var(--u-message-warn-bg, #fef9c3);
  color: var(--u-message-warn-color, #713f12);
}
.u-message-error {
  background: var(--u-message-error-bg, #fee2e2);
  color: var(--u-message-error-color, #7f1d1d);
}
.u-message-secondary {
  background: var(--u-message-secondary-bg, #e5e7eb);
  color: var(--u-message-secondary-color, #1f2937);
}
.u-message-contrast {
  background: var(--u-message-contrast-bg, #18181b);
  color: var(--u-message-contrast-color, #fafafa);
}
.u-message-enter-from {
  opacity: 0;
}
.u-message-enter-active {
  transition: opacity 0.3s;
}
.u-message-enter-to {
  opacity: 1;
}
.u-message-leave-from {
  opacity: 1;
  max-height: 1000px;
}
.u-message-leave-active {
  overflow: hidden;
  transition: max-height 0.3s cubic-bezier(0, 1, 0, 1), opacity 0.3s, margin 0.3s;
}
.u-message-leave-to {
  opacity: 0;
  max-height: 0;
  margin: 0;
}
.u-message-leave-active .u-message-close {
  display: none;
}
`;

const classes = {
  root: "u-messages",
  uimessage: {
    root: (params?: Record<string, unknown>) => {
      const severity = params?.["severity"] as string | undefined;
      return ["u-message u-component", severity ? `u-message-${severity}` : undefined].filter(
        Boolean
      ) as string[];
    },
    wrapper: "u-message-wrapper",
    summary: "u-message-summary",
    detail: "u-message-detail",
    icon: "u-message-icon",
    button: "u-message-close",
    buttonIcon: "u-message-close-icon",
  },
};

const flatClasses = {
  root: classes.root,
  "uimessage.root": classes.uimessage.root,
  "uimessage.wrapper": classes.uimessage.wrapper,
  "uimessage.summary": classes.uimessage.summary,
  "uimessage.detail": classes.uimessage.detail,
  "uimessage.icon": classes.uimessage.icon,
  "uimessage.button": classes.uimessage.button,
  "uimessage.buttonIcon": classes.uimessage.buttonIcon,
};

/** `useComponentBase`-shaped style module for `UMessages`. */
export const messagesStyleModule = { css, classes: flatClasses };
