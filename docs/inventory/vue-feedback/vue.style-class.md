# Vue style-class

ID: vue.style-class

Framework: vue; availability: public

## Authored interpretation

Applies and removes style classes through a Vue directive.

## Framework surface

Directive value: UStyleClassOptions | undefined. Options: selector, enterFromClass, enterActiveClass, enterToClass, leaveFromClass, leaveActiveClass, leaveToClass, toggleClass, hideOnOutsideClick, hideOnEscape, hideOnResize, resizeSelector (all optional; string for class/selector fields, boolean for hide flags). hideOnResize observes the resizeSelector element with ResizeObserver (first callback ignored), else listens for window resize. Component props/emits/slots: not applicable; this is a directive. Metadata: STYLE_CLASS_METADATA. Options are rebound on update; dismissal listeners are restored for a previously visible target. Enter/leave animation completion depends on animationend, with no timeout.

## Public exports

@ultimate/vue#UStyleClass
@ultimate/vue#UStyleClassOptions
@ultimate/vue/style-class#UStyleClass
@ultimate/vue/style-class#UStyleClassOptions

## Owned source and evidence

packages/vue/src/style-class/index.ts
packages/vue/src/style-class/style-class.ts

```text
packages/vue/src/style-class/index.ts: export
```

## Relationships

package.ultimate.vue.style-class → [vue.style-class](vue.style-class.md) (reconciled family alias)
package.ultimate.vue-core.directive (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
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
