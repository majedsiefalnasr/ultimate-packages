# Vue ripple

ID: vue.ripple

Framework: vue; availability: public

## Authored interpretation

Adds a ripple effect through a Vue directive.

## Framework surface

v-ripple registered as rippleDirective. Directive value: optional RippleBindingValue { pt, ptOptions } applied to the ink (root section) when it is created. Gated by ultimateConfig.ripple (off by default). Adds host class u-ripple and data-u-ripple, appends an aria-hidden ink span, listens for mousedown and clears the active state on animationend or after 401ms. Registers the shared ripple CSS through ripple-style. Component props/emits/slots: not applicable; this is a directive. Its style module imports @ultimate/uix-styles/ripple. Metadata: RIPPLE_METADATA.

## Public exports

@ultimate/vue#rippleDirective
@ultimate/vue#RippleBindingValue

## Owned source and evidence

packages/vue/src/ripple/index.ts
packages/vue/src/ripple/ripple.ts
packages/vue/src/ripple/ripple-style.ts

```text
packages/vue/src/ripple/index.ts: export
```

## Relationships

package.ultimate.vue.ripple → [vue.ripple](vue.ripple.md) (reconciled family alias)
package.ultimate.vue-core.directive (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.uix-styles.ripple (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.vue-core.config (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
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
