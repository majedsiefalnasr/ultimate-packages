# Vue UInlineMessage

ID: vue.inline-message

Framework: vue; availability: public

## Authored interpretation

Compact inline severity message with a default severity icon and a default slot.

## Framework surface

UInlineMessage is an Options API component with inheritAttrs false with no $attrs binding, so attributes such as class are not applied to the root; the inherited pt and ptOptions are accepted but the template binds no pass-through section. Barrel exports: UInlineMessage and createBaseInlineMessage; inlineMessageStyleModule is not re-exported. componentName inlinemessage differs from the family directory inline-message; Aura registry key inlinemessage. Props and defaults: severity = "error", icon = undefined. No emits, timers or close button. The default icon map is identical to UMessage; secondary and contrast severities have no default icon. role alert with aria-live polite. inline-message-style.ts is an untyped style module. This family has no @ultimate/uix-styles entry and keeps its css locally. Metadata: INLINE_MESSAGE_METADATA.

## Public exports

@ultimate/vue#UInlineMessage
@ultimate/vue/inline-message#UInlineMessage
@ultimate/vue#createBaseInlineMessage
@ultimate/vue/inline-message#createBaseInlineMessage

## Owned source and evidence

packages/vue/src/inline-message/BaseInlineMessage.ts
packages/vue/src/inline-message/InlineMessage.vue
packages/vue/src/inline-message/index.ts
packages/vue/src/inline-message/inline-message-style.ts

```text
packages/vue/src/inline-message/index.ts: export { default as UInlineMessage }
packages/vue/src/inline-message/InlineMessage.vue: aria-live="polite"
packages/vue/src/inline-message/InlineMessage.vue: inheritAttrs: false
packages/vue/src/index.ts: export * from "./inline-message";
packages/vue/package.json: "./inline-message": {
.github/workflows/ci.yml: run: pnpm run test
packages/vue/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.vue.inline-message → [vue.inline-message](vue.inline-message.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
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
