# Vue UProgressBar

ID: vue.progress-bar

Framework: vue; availability: public

## Authored interpretation

Displays determinate or indeterminate progress.

## Framework surface

Props: value (number, default null), showValue (boolean, default true), unit (string, default "%"), mode (string, default "determinate"), plus pt, ptOptions, unstyled and dt from the base component. Emits: none. Slots: default (replaces the label text). The label is hidden without a value and at 0; aria-valuenow is set whenever value is set, including in indeterminate mode. Native attributes reach the root; pt sections are root, value and label. CSS comes from @ultimate/uix-styles/progressbar. Metadata: PROGRESS_BAR_METADATA.

## Public exports

@ultimate/vue#UProgressBar
@ultimate/vue#createBaseProgressBar
@ultimate/vue/progress-bar#UProgressBar
@ultimate/vue/progress-bar#createBaseProgressBar

## Owned source and evidence

packages/vue/src/progress-bar/BaseProgressBar.ts
packages/vue/src/progress-bar/ProgressBar.vue
packages/vue/src/progress-bar/index.ts
packages/vue/src/progress-bar/progress-bar-style.ts

```text
packages/vue/src/progress-bar/index.ts: export
```

## Relationships

package.ultimate.vue.progress-bar → [vue.progress-bar](vue.progress-bar.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.uix-styles.progressbar (pending cross-batch)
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
