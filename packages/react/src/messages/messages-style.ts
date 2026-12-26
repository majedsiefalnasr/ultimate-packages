/**
 * Ultimate-owned adaptation of PrimeReact's `MessagesBase` CSS and class map
 * (source: `primereact-10.9.9:components/lib/messages/MessagesBase.js`).
 * Consumes the Aura `message` tokens (ADR-067). Rules are scoped under
 * `.u-messages` so that they do not restyle `UMessage`, which shares the
 * `u-message*` class names. Framework-local under ADR-082: only React ships a
 * Messages family, so there is no stylesheet to share.
 */
const css = /*css*/ `
.u-messages {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.u-messages .u-message {
  display: block;
  border-radius: dt('message.border.radius');
}
.u-messages .u-message-wrapper {
  display: flex;
  align-items: center;
  gap: dt('message.content.gap');
  padding: dt('message.content.padding');
}
.u-messages .u-message-icon {
  flex-shrink: 0;
}
.u-messages .u-message-summary:empty,
.u-messages .u-message-detail:empty {
  display: none;
}
.u-messages .u-message-summary {
  font-weight: dt('message.text.font.weight');
  font-size: dt('message.text.sm.font.size');
}
.u-messages .u-message-detail {
  font-size: dt('message.text.sm.font.size');
}
.u-messages .u-message-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  width: dt('message.close.button.width');
  height: dt('message.close.button.height');
  border-radius: dt('message.close.button.border.radius');
  padding: 0;
  margin-inline-start: auto;
  overflow: hidden;
  position: relative;
  color: inherit;
}
.u-messages .u-message-info {
  background: dt('message.info.background');
  color: dt('message.info.color');
}
.u-messages .u-message-success {
  background: dt('message.success.background');
  color: dt('message.success.color');
}
.u-messages .u-message-warn {
  background: dt('message.warn.background');
  color: dt('message.warn.color');
}
.u-messages .u-message-error {
  background: dt('message.error.background');
  color: dt('message.error.color');
}
.u-messages .u-message-secondary {
  background: dt('message.secondary.background');
  color: dt('message.secondary.color');
}
.u-messages .u-message-contrast {
  background: dt('message.contrast.background');
  color: dt('message.contrast.color');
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
