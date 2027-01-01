# React UMessage

ID: react.message

Framework: react; availability: public

## Authored interpretation

Inline severity message with optional icon, close button and timed dismissal.

## Framework surface

UMessage is React.forwardRef<HTMLDivElement, UMessageProps> and is not rendered through a portal. Barrel exports: UMessage and type UMessageProps. UMessageProps extends the div attributes (without the native content attribute): severity (default "info"), closable (false), icon, closeIcon, life, closeAriaLabel ("Close"), text, content (node or render function; a truthy value replaces the icon, text and close button), onClose({ originalEvent }), children, className, unstyled, pt and ptOptions. Remaining attributes are forwarded to the root. visible starts true and is never set back to true; the life timer does not call onClose. Default icon classes exist for info, success, warn and error. Accessibility: role="alert", aria-live="polite", aria-atomic="true", data-severity; the close button is labelled by closeAriaLabel. pt functions receive the props with the default severity applied (createPassThrough). Style module message-style.ts imports @ultimate/uix-styles/message. Exports messageStyleModule. Uses componentName message and Aura registry key message. Timing and styling detail: timer dismissal does not call onClose (only the close button does); secondary and contrast severities have no default icon. messageStyleModule is an untyped style module (a plain { css, classes } object) and is not part of the package barrels. Metadata: MESSAGE_METADATA (packages/component-metadata/src/records/message.ts); this source does not import it.

## Public exports

@ultimate/react#UMessage
@ultimate/react/message#UMessage
@ultimate/react#UMessageProps
@ultimate/react/message#UMessageProps

## Owned source and evidence

packages/react/src/message/index.ts
packages/react/src/message/message.tsx
packages/react/src/message/message-style.ts

```text
packages/react/src/message/index.ts: export { UMessage } from
packages/react/src/message/message.tsx: React.forwardRef<HTMLDivElement, UMessageProps>
packages/react/src/message/message.tsx: if (!life) return;
packages/react/src/message/message.tsx: onClose?.({ originalEvent: event });
packages/react/src/message/message.tsx: "aria-live": "polite",
packages/react/src/message/message.tsx: warn: "pi pi-exclamation-triangle"
packages/react/src/message/message-style.ts: export const messageStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     message,
packages/react/src/index.ts: export * from "./message";
packages/react/package.json: "./message": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
packages/component-metadata/src/records/message.ts: export const MESSAGE_METADATA
packages/react/src/message/message-style.ts: from "@ultimate/uix-styles/message";
```

## Relationships

package.ultimate.react.message → [react.message](react.message.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.message (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and shared-style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "not-run",
    "behavior": "Bounded React product specs for the overlay and notification families were not executed for this inventory.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/tooltip/ src/toast/ src/message/ src/block-ui/",
    "outcome": "not-run",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "limitations": "Not run for this inventory update; runtime statements in the record are read from source. Presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. The scoped inventory Node test is not a product test: it is outside test:scripts (provenance-only glob) and runs in the workflow's separate Inventory tests step.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
