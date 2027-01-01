# React UTimeline

ID: react.timeline

Framework: react; availability: public

## Authored interpretation

Display-only chain of events with a marker, connector and optional opposite and content slots in vertical or horizontal layout.

## Framework surface

UTimeline<T = unknown> (React.forwardRef exposing UTimelineHandle { getElement }) renders UTimelineProps<T>: value, align left|right|top|bottom|alternate (default left), layout vertical|horizontal (default vertical), dataKey (resolved via resolveFieldData), content/opposite/marker slots (UTimelineSlot<T>: static ReactNode or (item, index) => ReactNode), className, unstyled, pt, ptOptions, and native HTMLDivElement attributes forwarded to root. pt sections are root, event, opposite, separator, marker, connector and content, applied with createPassThrough and mergeProps. Events are keyed by the dataKey field when set, else by index, and a falsy marker result shows the default marker. timelineStyleModule holds local classes and consumes the structural CSS from @ultimate/uix-styles/timeline (ADR-082). Metadata: TIMELINE_METADATA.

## Public exports

@ultimate/react#UTimeline
@ultimate/react/timeline#UTimeline
@ultimate/react#UTimelineProps
@ultimate/react/timeline#UTimelineProps
@ultimate/react#UTimelineHandle
@ultimate/react/timeline#UTimelineHandle
@ultimate/react#UTimelineSlot
@ultimate/react/timeline#UTimelineSlot

## Owned source and evidence

packages/react/src/timeline/timeline-style.ts
packages/react/src/timeline/timeline.tsx
packages/react/src/timeline/index.ts

```text
packages/react/src/timeline/index.ts: export { UTimeline } from "./timeline";
packages/react/src/timeline/timeline.tsx: componentName: "timeline"
packages/react/src/index.ts: export * from "./timeline";
packages/react/package.json: "./timeline": {
packages/react/src/timeline/timeline-style.ts: export const timelineStyleModule = { css: style, classes };
packages/react/src/timeline/timeline.tsx: export const UTimeline = React.forwardRef(UTimelineInner)
packages/react-core/src/base/component-base.ts: import { useComponentStyle } from "../styling/use-component-style";
packages/themes/src/presets/aura/index.ts:     timeline,
.github/workflows/ci.yml: run: pnpm run test
package.json: "test:scripts": "node --test scripts/provenance/*.test.mjs"
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.timeline (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Inspected component, types, owned composition and local style sources exist. Source interpretation and supporting spec presence are not passing runtime verification."
  },
  {
    "state": "verified",
    "behavior": "The scoped React collection-presentation run passed (5 files, 78 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/data-view/ src/order-list/ src/organization-chart/ src/pick-list/ src/timeline/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 5 passed (5)\nTests 78 passed (78)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. Inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs); test:scripts covers provenance only.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
