# Toast styles

ID: uixstyles.toast

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Toast.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/toast only; exports the named string constant style with no imports or runtime logic. Covers .u-toast, message layout parts (.u-toast-message, -content, -text, -summary, -detail, -close-button), all 6 severity modifiers (info, success, warn, error, secondary, contrast), positioning classes (top/bottom left/right/center, center), enter/leave animations (@keyframes u-animate-toast-enter and u-animate-toast-leave), and :dir() support using toast.* and focus.ring.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/toast#style

## Owned source and evidence

packages/uix-styles/src/toast/index.ts

```text
packages/uix-styles/src/toast/index.ts: export const style = /*css*/ `
packages/uix-styles/src/toast/index.ts: .u-toast
packages/uix-styles/src/toast/index.ts: dt('toast.width')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The style constant is implemented in source; product behavior was not tested."
  }
]
```
