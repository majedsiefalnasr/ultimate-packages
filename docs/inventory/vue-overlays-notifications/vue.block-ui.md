# Vue UBlockUI

ID: vue.block-ui

Framework: vue; availability: public

## Authored interpretation

Wrapper that overlays its content with a blocking mask, optionally fixed to the document with scroll lock and z-index stacking.

## Framework surface

UBlockUI is an Options API component with inheritAttrs false; attributes reach the root through ptmi("root") and the mask takes ptm("mask"). Public methods are block(), unblock() and getElement(); the mask and aria-busy follow an internal state driven by both blocked and those methods. With fullScreen, blocking also blurs the focused element and unblocking restores focus to it. A fullScreen mask is teleported to body after mount. While a KeepAlive has the component deactivated, the mask is not on body and the scroll lock is released (block() neither locks nor blurs); both are applied on activation. Barrel exports: UBlockUI and createBaseBlockUI; blockUiStyleModule and BlockUIMaskParams are exported from block-ui-style.ts but not re-exported. componentName blockui differs from the family directory block-ui; Aura registry key blockui. Declared emits: blocked and unblocked. Props and defaults: blocked = false, fullScreen = false, baseZIndex = 0, autoZIndex = true. A module-level counter instanceCount builds the scroll lock id per instance. blocked at mount runs block() and emits blocked; the blocked watcher calls block() and unblock(). block() registers the scroll lock when fullScreen and sets the z-index after nextTick when autoZIndex, the z-index key is the string literal "modal"; unblock() releases the scroll lock and starts the leave animation; removeMask() clears the z-index once the animation ends (or after a 300 ms fallback) and then emits unblocked, and clearZIndex is not gated by autoZIndex. unmount while blocked emits no unblocked. The root has aria-busy bound to that internal state; the mask has no role or aria-hidden. The fullScreen mask is positioned fixed by the document rule; the stylesheet gives the mask position fixed, then absolute in a later rule, then fixed again only for the document variant. block-ui-style.ts is an untyped style module. This family has no @ultimate/uix-styles entry and keeps its css locally. Metadata: BLOCK_UI_METADATA. The u-overlay-mask-enter-active and u-overlay-mask-leave-active motion classes have no rule in block-ui-style.ts; they come from the shared base styles.

## Public exports

@ultimate/vue#UBlockUI
@ultimate/vue/block-ui#UBlockUI
@ultimate/vue#createBaseBlockUI
@ultimate/vue/block-ui#createBaseBlockUI

## Owned source and evidence

packages/vue/src/block-ui/BaseBlockUI.ts
packages/vue/src/block-ui/BlockUI.vue
packages/vue/src/block-ui/block-ui-style.ts
packages/vue/src/block-ui/index.ts

```text
packages/vue/src/block-ui/index.ts: export { default as UBlockUI }
packages/vue/src/block-ui/BlockUI.vue: emits: ["blocked", "unblocked"]
packages/vue/src/block-ui/BlockUI.vue: instanceCount
packages/vue/src/block-ui/BlockUI.vue: :aria-busy="isBlocked"
packages/vue/src/index.ts: export * from "./block-ui";
packages/vue/package.json: "./block-ui": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
packages/vue/src/block-ui/BlockUI.vue: v-bind="ptmi('root')"
```

## Relationships

package.ultimate.vue.block-ui → [vue.block-ui](vue.block-ui.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.zindex (pending cross-batch)
package.ultimate.vue-core.scroll-lock (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
