# Message styles

ID: uixstyles.message

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for the message component across Angular, React and Vue (ADR-082).

## Framework surface

See [authored signatures and interpretation](README.md). The module exports one named string constant, style, a CSS template (/*css*/) with embedded dt('...') design-token placeholders and no imports or runtime logic. Available at the subpath @ultimate/uix-styles/message only. Selectors: .u-message, .u-message-content-wrapper, .u-message-content, .u-message-icon, .u-message-text, .u-message-close-button, .u-message-close-icon, severity modifiers, .u-message-enter-active, .u-message-leave-active, and @keyframes u-animate-message-enter/leave. Omits outlined, simple, sm and lg rules because current UMessage APIs do not expose size or variant.

## Public exports

@ultimate/uix-styles/message#style

## Owned source and evidence

packages/uix-styles/src/message/index.ts

```text
packages/uix-styles/src/message/index.ts: export const style = /*css*/ `
packages/uix-styles/src/message/index.ts: .u-message-content-wrapper {
packages/uix-styles/src/message/index.ts: @keyframes u-animate-message-enter
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Message styles is present and consumed by Angular, React and Vue message style modules (ticket #261)."
  },
  {
    "state": "not-run",
    "behavior": "This inventory update ran no product tests or browser checks. Test files under packages/uix-styles/test exist but their presence is not a passing result here."
  }
]
```
