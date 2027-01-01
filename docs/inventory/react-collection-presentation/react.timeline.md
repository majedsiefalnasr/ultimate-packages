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
    "behavior": "Existing scoped React product specifications passed: 5 test files and 63 tests (timeline 5).",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/react exec vitest run src/data-view src/order-list src/organization-chart src/pick-list src/timeline --config vitest-react135.tmp.config.mjs --maxWorkers=1 --no-file-parallelism",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "outcome": "passed",
    "output": "Vitest 2.1.9, Node v24.15.0: Test Files 5 passed (5); Tests 63 passed (63): pick-list 30, order-list 13, data-view 10, organization-chart 5, timeline 5.",
    "limitations": "Temporary config vitest-react135.tmp.config.mjs (copied into packages/react for the run, then removed; not committed) set css.postcss.plugins=[] to bypass host ancestor /Users/majedsiefalnasr/postcss.config.mjs requiring missing postcss-import; PostCSS processing was not exercised. Workspace dependencies were already built. Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-collection-presentation/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/react vitest run. Workflow configuration only, not an observed successful CI execution or branch-protection claim. test:scripts is provenance-only and does not include inventory tests.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on scope != docs and !cancelled(); upstream dependencies may prevent execution. No remote CI observed."
  }
]
```
