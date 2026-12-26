/**
 * Message structural CSS: derived from `@primeuix/styles` 2.0.3's message
 * module with selectors and keyframe names adapted to Ultimate's `u-` prefix.
 * Shared by the Angular, React and Vue message style modules (ADR-082).
 */
export const style = /*css*/ `
.u-message {
  display: grid;
  grid-template-rows: 1fr;
  border-radius: dt('message.border.radius');
  outline-width: dt('message.border.width');
  outline-style: solid;
}

.u-message-content-wrapper {
  min-height: 0;
}

.u-message-content {
  display: flex;
  align-items: center;
  padding: dt('message.content.padding');
  gap: dt('message.content.gap');
}

.u-message-icon {
  flex-shrink: 0;
}

.u-message-close-button {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-inline-start: auto;
  overflow: hidden;
  position: relative;
  width: dt('message.close.button.width');
  height: dt('message.close.button.height');
  border-radius: dt('message.close.button.border.radius');
  background: transparent;
  transition:
    background dt('message.transition.duration'),
    color dt('message.transition.duration'),
    outline-color dt('message.transition.duration'),
    box-shadow dt('message.transition.duration'),
    opacity 0.3s;
  outline-color: transparent;
  color: inherit;
  padding: 0;
  border: none;
  cursor: pointer;
  user-select: none;
}

.u-message-close-icon {
  font-size: dt('message.close.icon.size');
  width: dt('message.close.icon.size');
  height: dt('message.close.icon.size');
}

.u-message-close-button:focus-visible {
  outline-width: dt('message.close.button.focus.ring.width');
  outline-style: dt('message.close.button.focus.ring.style');
  outline-offset: dt('message.close.button.focus.ring.offset');
}

.u-message-info {
  background: dt('message.info.background');
  outline-color: dt('message.info.border.color');
  color: dt('message.info.color');
  box-shadow: dt('message.info.shadow');
}

.u-message-info .u-message-close-button:focus-visible {
  outline-color: dt('message.info.close.button.focus.ring.color');
  box-shadow: dt('message.info.close.button.focus.ring.shadow');
}

.u-message-info .u-message-close-button:hover {
  background: dt('message.info.close.button.hover.background');
}

.u-message-success {
  background: dt('message.success.background');
  outline-color: dt('message.success.border.color');
  color: dt('message.success.color');
  box-shadow: dt('message.success.shadow');
}

.u-message-success .u-message-close-button:focus-visible {
  outline-color: dt('message.success.close.button.focus.ring.color');
  box-shadow: dt('message.success.close.button.focus.ring.shadow');
}

.u-message-success .u-message-close-button:hover {
  background: dt('message.success.close.button.hover.background');
}

.u-message-warn {
  background: dt('message.warn.background');
  outline-color: dt('message.warn.border.color');
  color: dt('message.warn.color');
  box-shadow: dt('message.warn.shadow');
}

.u-message-warn .u-message-close-button:focus-visible {
  outline-color: dt('message.warn.close.button.focus.ring.color');
  box-shadow: dt('message.warn.close.button.focus.ring.shadow');
}

.u-message-warn .u-message-close-button:hover {
  background: dt('message.warn.close.button.hover.background');
}

.u-message-error {
  background: dt('message.error.background');
  outline-color: dt('message.error.border.color');
  color: dt('message.error.color');
  box-shadow: dt('message.error.shadow');
}

.u-message-error .u-message-close-button:focus-visible {
  outline-color: dt('message.error.close.button.focus.ring.color');
  box-shadow: dt('message.error.close.button.focus.ring.shadow');
}

.u-message-error .u-message-close-button:hover {
  background: dt('message.error.close.button.hover.background');
}

.u-message-secondary {
  background: dt('message.secondary.background');
  outline-color: dt('message.secondary.border.color');
  color: dt('message.secondary.color');
  box-shadow: dt('message.secondary.shadow');
}

.u-message-secondary .u-message-close-button:focus-visible {
  outline-color: dt('message.secondary.close.button.focus.ring.color');
  box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
}

.u-message-secondary .u-message-close-button:hover {
  background: dt('message.secondary.close.button.hover.background');
}

.u-message-contrast {
  background: dt('message.contrast.background');
  outline-color: dt('message.contrast.border.color');
  color: dt('message.contrast.color');
  box-shadow: dt('message.contrast.shadow');
}

.u-message-contrast .u-message-close-button:focus-visible {
  outline-color: dt('message.contrast.close.button.focus.ring.color');
  box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
}

.u-message-contrast .u-message-close-button:hover {
  background: dt('message.contrast.close.button.hover.background');
}

.u-message-text {
  font-size: dt('message.text.font.size');
  font-weight: dt('message.text.font.weight');
}

.u-message-icon {
  font-size: dt('message.icon.size');
  width: dt('message.icon.size');
  height: dt('message.icon.size');
}

.u-message-enter-active {
  animation: u-animate-message-enter 0.3s ease-out forwards;
  overflow: hidden;
}

.u-message-leave-active {
  animation: u-animate-message-leave 0.15s ease-in forwards;
  overflow: hidden;
}

@keyframes u-animate-message-enter {
  from {
    opacity: 0;
    grid-template-rows: 0fr;
  }
  to {
    opacity: 1;
    grid-template-rows: 1fr;
  }
}

@keyframes u-animate-message-leave {
  from {
    opacity: 1;
    grid-template-rows: 1fr;
  }
  to {
    opacity: 0;
    margin: 0;
    grid-template-rows: 0fr;
  }
}
`;
