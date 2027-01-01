# Vue UInplace

ID: vue.inplace

Framework: vue; availability: public

## Authored interpretation

Switches between display and editable content.

## Framework surface

Props: active (boolean, default false), disabled (boolean, default false), preventClick (boolean, default false), displayProps (object, default undefined), plus inherited dt, unstyled, pt and ptOptions. Emits: open(event), close(event), update:active(boolean). Slots: display (no slot props), content (closeCallback function). The display merges displayProps with PT, opens on click or Enter when enabled, and regains focus after closing. The display role=button has tabindex=0 even when disabled and lacks a Space handler. CSS comes from @ultimate/uix-styles/inplace. Metadata: INPLACE_METADATA.

## Public exports

@ultimate/vue#UInplace
@ultimate/vue#createBaseInplace
@ultimate/vue/inplace#UInplace
@ultimate/vue/inplace#createBaseInplace

## Owned source and evidence

packages/vue/src/inplace/BaseInplace.ts
packages/vue/src/inplace/Inplace.vue
packages/vue/src/inplace/index.ts
packages/vue/src/inplace/inplace-style.ts

```text
packages/vue/src/inplace/index.ts: export
```

## Relationships

package.ultimate.vue.inplace → [vue.inplace](vue.inplace.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.uix-styles.inplace (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Scoped source and package entrypoint declarations inspected; runtime behavior is not inferred from another framework."
  },
  {
    "state": "verified",
    "behavior": "The existing scoped Vue unit suites passed using the default Vitest configuration.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/ripple/ src/key-filter/ src/style-class/ src/animate-on-scroll/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: 13 files passed, 141 tests passed.",
    "limitations": "Local jsdom unit tests only; no browser, visual, accessibility, publication or remote CI verification.",
    "run": "docs/inventory/vue-feedback/product-run.json"
  }
]
```
