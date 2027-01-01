# UInplace

ID: react.inplace

Framework: react; availability: public

## Authored interpretation

Switches between display and editable content.

## Framework surface

UInplace is forwardRef<UInplaceHandle, UInplaceProps> exposing { getElement() }; UInplaceProps extends div HTML attributes (without children and onToggle) and adds active=false, disabled=false, preventClick=false, closable=false, closeIcon, closeAriaLabel="Close", tabIndex=0, ariaLabel, onToggle, onOpen, onClose, display, children(closeCallback), unstyled, pt (root, display, content, closeButton) and ptOptions. Remaining attributes forward to the root div (aria-live="polite"). Controlled iff onToggle supplied; otherwise active initializes internal state. Disabled gates opening and closing; preventClick gates click, Enter, NumpadEnter and Space. Uncontrolled active prop changes after mount sync via useUpdateEffect and call onOpen or onClose with no event. A close callback without an event skips onClose and supplies undefined as the controlled toggle originalEvent. Render-prop composition has no separate marker components. inplaceStyleModule is source-only. Styled using useComponentBase and @ultimate/uix-styles/inplace CSS extended with local close-button rules; props do not expose dt. Exports UInplaceHandle. Its style module imports @ultimate/uix-styles/inplace. Metadata: INPLACE_METADATA.

## Public exports

@ultimate/react#UInplace
@ultimate/react/inplace#UInplace
@ultimate/react#UInplaceProps
@ultimate/react/inplace#UInplaceProps
@ultimate/react#UInplaceHandle
@ultimate/react/inplace#UInplaceHandle

## Owned source and evidence

packages/react/src/inplace/index.ts
packages/react/src/inplace/inplace-style.ts
packages/react/src/inplace/inplace.tsx

```text
packages/react/src/inplace/inplace.tsx: UInplace
packages/react/src/inplace/index.ts: UInplace
packages/react/src/inplace/inplace.spec.tsx: describe(
packages/react/src/inplace/inplace.tsx: export const UInplace = React.forwardRef<UInplaceHandle, UInplaceProps>
packages/react/src/inplace/inplace.tsx: closable = false,
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.inplace (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implements the described surface."
  },
  {
    "state": "verified",
    "behavior": "The scoped React feedback run passed (12 files, 138 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/key-filter/ src/style-class/ src/ripple/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 12 passed (12)\nTests 138 passed (138)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-feedback/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "The configured non-docs CI Test step invokes root pnpm run test, which recursively includes React vitest run, subject to conditions and prerequisites; no remote execution or branch protection is asserted.",
    "workflow": ".github/workflows/ci.yml"
  }
]
```
