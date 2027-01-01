# Vue key-filter

ID: vue.key-filter

Framework: vue; availability: public

## Authored interpretation

Filters keyboard input through a Vue directive.

## Framework surface

Directive value: RegExp | UKeyFilterPattern | UKeyFilterOptions | undefined; UKeyFilterOptions has optional pattern (RegExp | UKeyFilterPattern) and validateOnly (boolean). A preset may also be chosen by modifier (v-key-filter.int). The host is an input or textarea, or the first one inside the bound element. Only the typed key is tested, and paste per character; with validateOnly both are tested as the value they would produce. Without validateOnly, input and composition end drop a rejected last character and resync v-model (ADR-113). Component props/emits/slots: not applicable; this is a directive. Metadata: KEY_FILTER_METADATA. An unanchored preset regex may accept a mixed valid/invalid composed value because the test checks for any match.

## Public exports

@ultimate/vue#UKeyFilter
@ultimate/vue#UKeyFilterPattern
@ultimate/vue#UKeyFilterOptions
@ultimate/vue/key-filter#UKeyFilter
@ultimate/vue/key-filter#UKeyFilterPattern
@ultimate/vue/key-filter#UKeyFilterOptions

## Owned source and evidence

packages/vue/src/key-filter/index.ts
packages/vue/src/key-filter/key-filter.ts

```text
packages/vue/src/key-filter/index.ts: export
```

## Relationships

package.ultimate.vue.key-filter → [vue.key-filter](vue.key-filter.md) (reconciled family alias)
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
