# Vue UMeterGroup

ID: vue.meter-group

Framework: vue; availability: public

## Authored interpretation

Displays grouped meter values.

## Framework surface

Props: value (readonly unknown[] array of items with label, color, value and optional icon, default []), min=0, max=100, orientation="horizontal", labelPosition="end", labelOrientation="horizontal", plus inherited dt, unstyled, pt and ptOptions. Emits: none. Slots: label, meter, start and end. The root carries role=meter and forwards attributes; aria-valuenow is the rounded total percentage scaled from min/max, while aria-valuemin and aria-valuemax are the raw bounds. This can produce inconsistent ARIA units when the bounds differ from 0 and 100. The meter slot runs for each item; the default segment renders only when the rounded percent is positive, with unrounded size. percentages is the cumulative raw sum; cumulativePercentages applies rounding and scaling. CSS is local. Metadata: METER_GROUP_METADATA.

## Public exports

@ultimate/vue#UMeterGroup
@ultimate/vue#createBaseMeterGroup
@ultimate/vue/meter-group#UMeterGroup
@ultimate/vue/meter-group#createBaseMeterGroup

## Owned source and evidence

packages/vue/src/meter-group/BaseMeterGroup.ts
packages/vue/src/meter-group/MeterGroup.vue
packages/vue/src/meter-group/index.ts
packages/vue/src/meter-group/meter-group-style.ts

```text
packages/vue/src/meter-group/index.ts: export
```

## Relationships

package.ultimate.vue.meter-group → [vue.meter-group](vue.meter-group.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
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
