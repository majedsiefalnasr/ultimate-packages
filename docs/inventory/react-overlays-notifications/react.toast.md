# React UToast

ID: react.toast

Framework: react; availability: public

## Authored interpretation

Imperative toast stack with seven positions, severities and timed or sticky messages.

## Framework surface

UToast is React.forwardRef<UToastHandle, UToastProps>. Handle: show, remove (exactly one message, by object or caller id) and clear. Props: position, life (3000), className, appendTo ('self'), baseZIndex (0), autoZIndex, unstyled, pt, ptOptions, motionOptions and forwarded root attributes. Message content is a node or a render function and keeps the close button unless closable is false. A non-sticky message uses entry.life || life || 3000; hover stops the timer and leaving restarts the full life. Enter and leave motion runs through @ultimate/uix-motion. Layering uses useZIndex on the toast bucket (1200 when baseZIndex is 0). No group routing. Style: shared @ultimate/uix-styles/toast CSS plus local class slots. Aura registry key: toast.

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
```

## Relationships

package.ultimate.react.toast → [react.toast](react.toast.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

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
    "revision": "7b296258f469ba37ed2367cafbf3f2dbf95398f0",
    "limitations": "Not run by instruction to avoid heavy local load (no vitest, build or Storybook); node_modules is absent in the worktree. No product or host repair attempted; presence of spec files is not pass evidence."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
