# Vue USkeleton

ID: vue.skeleton

Framework: vue; availability: public

## Authored interpretation

Displays a loading placeholder.

## Framework surface

Props: shape (string, default "rectangle"), animation (string, default "wave"), borderRadius (string, default undefined), size (string, default undefined), width (string, default "100%"), height (string, default "1rem"), plus inherited unstyled, dt, pt and ptOptions; native attributes reach the root. Emits: none. Slots: none. Its style module imports @ultimate/uix-styles/skeleton. Metadata: SKELETON_METADATA.

## Public exports

@ultimate/vue#USkeleton
@ultimate/vue/skeleton#USkeleton

## Owned source and evidence

packages/vue/src/skeleton/BaseSkeleton.ts
packages/vue/src/skeleton/Skeleton.vue
packages/vue/src/skeleton/index.ts
packages/vue/src/skeleton/skeleton-style.ts

```text
packages/vue/src/skeleton/index.ts: export
```

## Relationships

package.ultimate.vue.skeleton → [vue.skeleton](vue.skeleton.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.uix-styles.skeleton (pending cross-batch)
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
