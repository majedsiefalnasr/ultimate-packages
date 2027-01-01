# Vue animate-on-scroll

ID: vue.animate-on-scroll

Framework: vue; availability: public

## Authored interpretation

Toggles animation classes based on viewport visibility.

## Framework surface

Directive value: AnimateOnScrollValue | undefined. Options: enterClass (string), leaveClass (string), root (HTMLElement | null), rootMargin (string), threshold (number), once (boolean); all optional. Component props/emits/slots: not applicable; this is a directive. Metadata: ANIMATE_ON_SCROLL_METADATA. The .once modifier also enables once. Threshold defaults to 0.5 (including NaN); a second observer with threshold 0 resets state when the top is positive and the element no longer intersects. Binding changes are not handled after mount.

## Public exports

@ultimate/vue#animateOnScrollDirective
@ultimate/vue#AnimateOnScrollValue
@ultimate/vue/animate-on-scroll#animateOnScrollDirective
@ultimate/vue/animate-on-scroll#AnimateOnScrollValue

## Owned source and evidence

packages/vue/src/animate-on-scroll/animate-on-scroll.ts
packages/vue/src/animate-on-scroll/index.ts

```text
packages/vue/src/animate-on-scroll/index.ts: export
```

## Relationships

package.ultimate.vue.animate-on-scroll → [vue.animate-on-scroll](vue.animate-on-scroll.md) (reconciled family alias)
package.ultimate.vue-core.directive (pending cross-batch)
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
