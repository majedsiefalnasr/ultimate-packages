# Vue UScrollTop

ID: vue.scroll-top

Framework: vue; availability: public

## Authored interpretation

Provides a control to scroll the page to the top.

## Framework surface

Props: target (string, default "window"), threshold (number, default 400), behavior (string, default "smooth"), buttonAriaLabel (string, default "Scroll to top"). Emits: show, hide. Slots: none. Metadata: SCROLL_TOP_METADATA. Inherited base props exist, but consumer attributes and PT are not forwarded by the template. The UButton appears when a scroll event exceeds threshold, emits show/hide, and uses useZIndex. For target=parent the initial mount attempts to read parentElement from the v-if placeholder. CSS is local.

## Public exports

@ultimate/vue#UScrollTop
@ultimate/vue#createBaseScrollTop
@ultimate/vue/scroll-top#UScrollTop
@ultimate/vue/scroll-top#createBaseScrollTop

## Owned source and evidence

packages/vue/src/scroll-top/BaseScrollTop.ts
packages/vue/src/scroll-top/ScrollTop.vue
packages/vue/src/scroll-top/index.ts
packages/vue/src/scroll-top/scroll-top-style.ts

```text
packages/vue/src/scroll-top/index.ts: export
```

## Relationships

package.ultimate.vue.scroll-top → [vue.scroll-top](vue.scroll-top.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.vue-core.zindex (pending cross-batch)
package.ultimate.vue.button (pending cross-batch)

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
