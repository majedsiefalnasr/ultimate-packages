# React UToast

ID: react.toast

Framework: react; availability: public

## Authored interpretation

Imperative toast stack with seven positions, severities and timed or sticky messages.

## Framework surface

UToast is React.forwardRef<UToastHandle, UToastProps>. Barrel exports: UToast and types UToastProps, UToastHandle and UToastMessageOptions. It is not portalled by default: appendTo defaults to "self" and the root element is returned in place; only another appendTo value wraps it in Portal. Handle: show (one message or an array), remove (exactly one message, the same object first, otherwise a matching caller id) and clear (every message). remove and clear mark entries as leaving, and each item then plays its leave motion before it is dropped. Props: position (default "top-right"; seven positions), life (3000), className, appendTo ("self"), baseZIndex (0), autoZIndex (true), unstyled, pt, ptOptions, motionOptions and root HTML attributes, which are forwarded. UToastMessageOptions: severity (success, info, warn, error, secondary, contrast), summary, detail, life, sticky, closable, content (node or render function receiving { message, close }); extra keys are accepted, and of those the component itself reads only id. Timing: a non-sticky message uses entry.life || life || 3000, so life 0 falls back rather than dismissing at once; hover stops the timer and leaving restarts the full life. Enter and leave motion uses createMotion from @ultimate/uix-motion (name u-toast-message). Accessibility: each message has role="alert", aria-live="assertive" and aria-atomic="true"; the close button, kept for custom content unless closable is false, has the fixed aria-label="Close". Layering: useZIndex sets the "toast" bucket on the root while there are messages and autoZIndex (1200 when baseZIndex is 0), clears it when the list empties, and clears it again on unmount if still applied. State: nextId is a module-level mutable counter shared by all instances. No group routing. Style: toastStyleModule is an untyped style module (a plain { css, classes } object), not part of the package barrels; its CSS is the shared @ultimate/uix-styles/toast module, which also fixes the root position, z-index 1200 and the seven position classes. componentName toast is passed to useComponentBase; the theme preset lookup resolves the Aura registry key toast, which matches it. pt sections: root, message, messageContent, messageText, summary, detail, closeButton and motion. Metadata: TOAST_METADATA (packages/component-metadata/src/records/toast.ts); this source does not import it.

## Public exports

@ultimate/react#UToast
@ultimate/react/toast#UToast
@ultimate/react#UToastProps
@ultimate/react/toast#UToastProps
@ultimate/react#UToastHandle
@ultimate/react/toast#UToastHandle
@ultimate/react#UToastMessageOptions
@ultimate/react/toast#UToastMessageOptions

## Owned source and evidence

packages/react/src/toast/index.ts
packages/react/src/toast/toast.tsx
packages/react/src/toast/toast-style.ts

```text
packages/react/src/toast/index.ts: export { UToast } from
packages/react/src/toast/toast.tsx: let nextId = 0;
packages/react/src/toast/toast.tsx: React.forwardRef<UToastHandle, UToastProps>
packages/react/src/toast/toast.tsx: durationRef.current = entry.life || defaultLife || 3000;
packages/react/src/toast/toast.tsx: "aria-live": "assertive"
packages/react/src/toast/toast.tsx: entry.closable !== false
packages/react/src/toast/toast-style.ts: export const toastStyleModule = { css, classes };
packages/themes/src/presets/aura/index.ts:     toast,
packages/react/src/index.ts: export * from "./toast";
packages/react/package.json: "./toast": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
packages/component-metadata/src/records/toast.ts: export const TOAST_METADATA
packages/react/src/toast/toast.tsx: appendTo = "self",
packages/react/src/toast/toast.tsx: from "@ultimate/uix-motion";
packages/react/src/toast/toast-style.ts: from "@ultimate/uix-styles/toast";
```

## Relationships

package.ultimate.react.toast → [react.toast](react.toast.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.react-core.overlay (pending cross-batch)
package.ultimate.react-core.zindex (pending cross-batch)
package.ultimate.uix-styles.toast (pending cross-batch)
package.ultimate.uix-motion.root (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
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
