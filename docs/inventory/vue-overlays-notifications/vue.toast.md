# Vue UToast

ID: vue.toast

Framework: vue; availability: public

## Authored interpretation

Event-bus driven stack of timed toast messages grouped by an optional group key and positioned by a style class.

## Framework surface

UToast is an Options API component with inheritAttrs false; $attrs and the root pass-through are merged onto the container. Barrel exports: UToast and createBaseToast. Props: group, position, life (3000), appendTo ('self'), baseZIndex (0), autoZIndex and breakpoints. Messages come from toastEventBus: add is filtered by group, remove matches the generated id, and remove-all clears every container regardless of group. A timer starts only for a truthy duration; hover pauses it and leaving resumes the remaining time. Slots: #message replaces the text and keeps the close button; #container replaces the whole message. transition-group provides motion, and the z-index (from 1100 when baseZIndex is 0) is cleared after the last leave. Props and defaults: group = null, position = "top-right", life = 3000, appendTo = "self", baseZIndex = 0, autoZIndex = true. It is rendered through UPortal with the appendTo prop forwarded to it. A module-level counter nextId gives each message its id. Style: shared @ultimate/uix-styles/toast CSS plus local class slots; position: fixed and z-index 1200 come from that stylesheet. Root and message class resolvers return joined strings. toast-style.ts is an untyped style module that exports toastStyleModule, which the barrel does not re-export. componentName toast; Aura registry key toast. Pass-through sections are root, message, messageContent, messageText, summary, detail and closeButton. No emits are declared. Metadata: TOAST_METADATA. Its z-index comes from ZIndex in uix-utils. Calling remove(message) with the original options object removes nothing, because only entries carrying the generated id match.

## Public exports

@ultimate/vue#UToast
@ultimate/vue/toast#UToast
@ultimate/vue#createBaseToast
@ultimate/vue/toast#createBaseToast

## Owned source and evidence

packages/vue/src/toast/BaseToast.ts
packages/vue/src/toast/Toast.vue
packages/vue/src/toast/index.ts
packages/vue/src/toast/toast-style.ts

```text
packages/vue/src/toast/index.ts: export { default as UToast }
packages/vue/src/toast/Toast.vue: nextId
packages/vue/src/toast/Toast.vue: entry.life ?? this.life
packages/vue/src/toast/Toast.vue: aria-live="assertive"
packages/vue/src/index.ts: export * from "./toast";
packages/vue/package.json: "./toast": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.vue.toast → [vue.toast](vue.toast.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.service (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.toast (pending cross-batch)
package.ultimate.vue-core.overlay (pending cross-batch)
package.ultimate.uix-utils (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and local style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The bounded Vue product specs for the overlay and notification families passed in one local run.",
    "run": "docs/inventory/vue-overlays-notifications/product-run.json",
    "command": "NODE_OPTIONS=--max-old-space-size=2048 pnpm --filter @ultimate/vue exec vitest run src/dialog/ src/drawer/ src/popover/ src/confirm-dialog/ src/confirm-popup/ src/dynamic-dialog/ src/tooltip/ src/toast/ src/message/ src/inline-message/ src/block-ui/ --maxWorkers=1 --no-file-parallelism",
    "outcome": "passed",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "output": "Test Files  11 passed (11)\nTests  123 passed (123)",
    "limitations": "A single local run on Node 24.15.0 with the repository default Vitest config; existing workspace package dist outputs (newer than every non-spec source file) were used, not rebuilt for this run. CSS processing, visuals and browser layout are not verified; not a remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/vue test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests run in the separate CI step 'Inventory tests' (node --test scripts/inventory/*.test.mjs, if !cancelled()), not through test:scripts.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
