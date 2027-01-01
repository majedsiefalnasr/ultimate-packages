# Angular UTimeline

ID: angular.timeline

Framework: angular; availability: public

## Authored interpretation

Display-only chain of events with a marker, connector and optional opposite and content slots, in vertical or horizontal layout.

## Framework surface

Selector u-timeline; standalone generic UTimeline<T=unknown>, OnPush, ViewEncapsulation.None, componentName "timeline", implements UBlockableUI (getBlockableElement returns the first child, else the host). Inputs value: T[]=[], align: "left"|"right"|"top"|"bottom"|"alternate"="left", layout: "vertical"|"horizontal"="vertical". No outputs. @ContentChild template references #content, #opposite and #marker receive the event as implicit context; the marker falls back to a default div and a connector renders for every event except the last. Root and sections carry data-p. pt sections event, eventOpposite, eventSeparator, eventMarker, eventConnector and eventContent are applied through the UBind host directive and ptm, with host and root applied after view checks. The style module holds local classes and consumes the structural CSS from @ultimate/uix-styles/timeline (ADR-082), which branches on align and layout. Consumer availability: @ultimate/ng#UTimeline, @ultimate/ng/timeline#UTimeline. Extends UBaseComponent with inherited dt and unstyled. Aura registers this component's preset through the themes package; that relationship does not prove runtime completeness. The style module exports timelineStyleModule. Renders custom slot templates via ngTemplateOutlet. Declares no outputs. Metadata: TIMELINE_METADATA.

## Public exports

@ultimate/ng#UTimeline
@ultimate/ng/timeline#UTimeline

## Owned source and evidence

packages/ng/src/timeline/index.ts
packages/ng/src/timeline/timeline-style.ts
packages/ng/src/timeline/timeline.ts

```text
packages/ng/src/timeline/timeline.ts: export class UTimeline
packages/ng/src/timeline/index.ts: export { UTimeline } from "./timeline";
packages/ng/src/index.ts: export * from "@ultimate/ng/timeline";
packages/ng/package.json: "./timeline"
packages/ng/src/timeline/timeline-style.ts: export const timelineStyleModule = { css: style, classes };
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     timeline,
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.timeline (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, owned types, template composition, helpers and style adapters exist; source presence is not execution."
  },
  {
    "state": "verified",
    "behavior": "Existing bounded four-family Angular product specs passed once (76 tests; Timeline 5).",
    "command": "NODE_OPTIONS=--max-old-space-size=1024 pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{data-view,order-list,pick-list,timeline}/*.spec.ts'",
    "outcome": "passed",
    "revision": "3864a1d23b5ef0c5601ff740c104fdec4584d14d",
    "output": "Exit 0. Vitest 4.0.8: 4 files, 76 tests passed (Timeline 5, DataView 21, OrderList 13, PickList 37). Angular warnings NG8113 for unused UStepList/UStepPanels in VerticalStepperHost (src/g3c1-aura-styles.spec.ts), NG8102 for step() ?? 1 (src/input-number/input-number.ts:90:19).",
    "run": "docs/inventory/angular-collection-presentation/product-run.json",
    "limitations": "Local Angular unit tests only; not browser/accessibility/visual, Storybook, publication, full package build or remote CI. Coverage includes imported foundations and does not prove exhaustive coverage. Warnings were not repaired."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs Test step runs root pnpm run test, recursively including Angular ng test --project=ng; inventory tests are outside provenance-only test:scripts. Configuration only, no remote run observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional !cancelled() and classification scope != docs; branch protection not observed."
  }
]
```
