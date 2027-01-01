# Angular UTimeline

ID: angular.timeline

Framework: angular; availability: public

## Authored interpretation

Display-only chain of events with a marker, connector and optional opposite and content slots, in vertical or horizontal layout.

## Framework surface

Selector u-timeline; standalone generic UTimeline<T=unknown>, OnPush, ViewEncapsulation.None, componentName "timeline", implements UBlockableUI (getBlockableElement returns the first child, else the host). Inputs value: T[]=[], align: "left"|"right"|"top"|"bottom"|"alternate"="left", layout: "vertical"|"horizontal"="vertical". No outputs. @ContentChild template references #content, #opposite and #marker receive the event as implicit context; the marker falls back to a default div and a connector renders for every event except the last. Root and sections carry data-p. pt sections event, eventOpposite, eventSeparator, eventMarker, eventConnector and eventContent are applied through the UBind host directive and ptm, with host and root applied after view checks. The style module holds local classes and consumes the structural CSS from @ultimate/uix-styles/timeline (ADR-082), which branches on align and layout. Consumer availability: @ultimate/ng#UTimeline, @ultimate/ng/timeline#UTimeline. Extends UBaseComponent with inherited dt, unstyled, pt and ptOptions. Provides U_PARENT_INSTANCE; instance or global unstyled skips registration and removes cx() classes, while dt writes scoped variables. Aura registers this component's preset through the themes package; that relationship does not prove runtime completeness. The style module exports timelineStyleModule. Renders custom slot templates via ngTemplateOutlet. Declares no outputs. Metadata: TIMELINE_METADATA.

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
package.ultimate.ng.block-ui (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.uix-utils.classnames (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation, owned types, template composition, helpers and style adapters exist; source presence is not execution."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-collection-presentation/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
