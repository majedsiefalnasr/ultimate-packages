# Vue UTimeline

ID: vue.timeline

Framework: vue; availability: public

## Authored interpretation

Display-only chain of events with marker, connector and opposite and content slots in vertical or horizontal layout.

## Framework surface

UTimeline and createBaseTimeline (componentName timeline, extending createBaseComponent directly as a display component). Props: value, align (default left, including alternate), layout (default vertical) and dataKey; inheritAttrs is false. Renders an ordered list. Scoped slots opposite, marker, connector and content receive {item, index}; the marker and connector fall back to default divs and no connector renders after the last event. Events are keyed by the dataKey field when set, else by index. Root and sections carry data-p; pt sections event, eventOpposite, eventSeparator, eventMarker, eventConnector and eventContent receive {index, count} context. timelineStyleModule holds local classes and consumes the structural CSS from @ultimate/uix-styles/timeline (ADR-082). createBaseTimeline is the only base factory exported by any family barrel in this scope. The barrel exposes the component and createBaseTimeline at the root and family subpath, and declared dist paths do not establish publication. The Aura preset registration does not prove rendered appearance. The SFC uses resolveFieldData and cn from @ultimate/uix-utils. Metadata: TIMELINE_METADATA.

## Public exports

@ultimate/vue#UTimeline
@ultimate/vue/timeline#UTimeline
@ultimate/vue#createBaseTimeline
@ultimate/vue/timeline#createBaseTimeline

## Owned source and evidence

packages/vue/src/timeline/Timeline.vue
packages/vue/src/timeline/BaseTimeline.ts
packages/vue/src/timeline/timeline-style.ts
packages/vue/src/timeline/index.ts

```text
packages/vue/src/timeline/Timeline.vue: name: "UTimeline"
packages/vue/src/timeline/BaseTimeline.ts: createBaseTimeline
packages/vue/src/timeline/timeline-style.ts: export const timelineStyleModule = { css: style, classes };
packages/vue/src/timeline/index.ts: export { default as UTimeline } from "./Timeline.vue";
packages/vue/src/index.ts: export * from "./timeline";
packages/vue/package.json: "./timeline": {
packages/vue/tsup.config.ts: "timeline/index"
packages/themes/src/presets/aura/index.ts:     timeline,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
packages/vue/src/timeline/index.ts: export { createBaseTimeline } from "./BaseTimeline";
packages/vue/src/timeline/Timeline.vue: inheritAttrs: false
```

## Relationships

package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.timeline (pending cross-batch)
package.ultimate.uix-utils.root (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The SFC, base factory and local style module exist in source; implementation evidence alone is not a passing behavior check."
  },
  {
    "state": "verified",
    "behavior": "Existing scoped Vue product specifications passed: 5 test files and 64 tests (timeline 10).",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 5 passed (5); Tests 64 passed (64): pick-list 22, order-list 14, organization-chart 12, timeline 10, data-view 6.",
    "limitations": "Local jsdom unit tests with the default Vue package config and already built workspace dependencies; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/vue-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured conditional non-docs CI Test step runs root pnpm run test, which invokes the Vue test script; this describes workflow configuration, not a successful run or branch protection. The inventory Node tests are run by the separate CI step \"Inventory tests\" (node --test scripts/inventory/*.test.mjs), not by test:scripts, whose glob is provenance-only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); earlier steps can prevent execution. No remote CI run observed."
  }
]
```
