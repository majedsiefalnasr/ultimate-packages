# Vue UProgressSpinner

ID: vue.progress-spinner

Framework: vue; availability: public

## Authored interpretation

Displays circular progress indication.

## Framework surface

Props: strokeWidth (string, default "2"), fill (string, default "none"), animationDuration (string, default "2s"), ariaLabel (string, default null), plus inherited pt, ptOptions, unstyled and dt. pt covers root, spin and circle. CSS comes from @ultimate/uix-styles/progressspinner. Emits: none. Slots: none. Metadata: PROGRESS_SPINNER_METADATA.

## Public exports

@ultimate/vue#UProgressSpinner
@ultimate/vue#createBaseProgressSpinner
@ultimate/vue/progress-spinner#UProgressSpinner
@ultimate/vue/progress-spinner#createBaseProgressSpinner

## Owned source and evidence

packages/vue/src/progress-spinner/BaseProgressSpinner.ts
packages/vue/src/progress-spinner/ProgressSpinner.vue
packages/vue/src/progress-spinner/index.ts
packages/vue/src/progress-spinner/progress-spinner-style.ts

```text
packages/vue/src/progress-spinner/index.ts: export
```

## Relationships

package.ultimate.vue.progress-spinner → [vue.progress-spinner](vue.progress-spinner.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.uix-styles.progressspinner (pending cross-batch)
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
