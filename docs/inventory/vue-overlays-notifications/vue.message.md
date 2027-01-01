# Vue UMessage

ID: vue.message

Framework: vue; availability: public

## Authored interpretation

Inline severity message with optional close button, optional automatic dismissal and default severity icons.

## Framework surface

UMessage is an Options API component with inheritAttrs false; attributes reach the root through ptmi("root"). Barrel exports: UMessage and createBaseMessage. Declared emits: close with { originalEvent }, emitted by the close button and the container closeCallback. Props: severity = "info", closable = false, life = null, icon = undefined, closeIcon = undefined, closeAriaLabel = "Close", plus the inherited pt, ptOptions, unstyled and dt. life is read once on mount; timer dismissal does not emit close. Slots: default, container (closeCallback), icon and closeicon. The root has role=alert, aria-live=assertive, aria-atomic=true and is wrapped in <transition name="u-message" appear>. Default icon classes map info, success, warn and error. message-style.ts is an untyped style module that imports @ultimate/uix-styles/message. message-style.ts exports messageStyleModule, which the barrel does not re-export. Uses componentName message and Aura registry key message. Metadata: MESSAGE_METADATA. secondary and contrast severities have no default icon.

## Public exports

@ultimate/vue#UMessage
@ultimate/vue/message#UMessage
@ultimate/vue#createBaseMessage
@ultimate/vue/message#createBaseMessage

## Owned source and evidence

packages/vue/src/message/BaseMessage.ts
packages/vue/src/message/Message.vue
packages/vue/src/message/index.ts
packages/vue/src/message/message-style.ts

```text
packages/vue/src/message/index.ts: export { default as UMessage }
packages/vue/src/message/Message.vue: emits: ["close"]
packages/vue/src/message/Message.vue: aria-live="assertive"
packages/vue/src/index.ts: export * from "./message";
packages/vue/package.json: "./message": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.vue.message → [vue.message](vue.message.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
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
