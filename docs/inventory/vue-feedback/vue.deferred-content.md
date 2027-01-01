# Vue UDeferredContent

ID: vue.deferred-content

Framework: vue; availability: public

## Authored interpretation

Defers content activation until it approaches the viewport.

## Framework surface

Props: none local; inherits pt, ptOptions, unstyled and dt. Emits: load. Slots: default (rendered after the first successful load). The root forwards attributes via ptmi. On mount and subsequent window scroll events the component loads when the root top is at or above document.documentElement.clientHeight, including when above the viewport. The scroll listener is removed on load or unmount. Nested scrolling alone does not trigger loading. The base style module is empty. Metadata: DEFERRED_CONTENT_METADATA.

## Public exports

@ultimate/vue#UDeferredContent
@ultimate/vue/deferred-content#UDeferredContent

## Owned source and evidence

packages/vue/src/deferred-content/DeferredContent.vue
packages/vue/src/deferred-content/index.ts
packages/vue/src/deferred-content/BaseDeferredContent.ts

```text
packages/vue/src/deferred-content/index.ts: export
```

## Relationships

package.ultimate.vue.deferred-content → [vue.deferred-content](vue.deferred-content.md) (reconciled family alias)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.vue-core.base (pending cross-batch)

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
