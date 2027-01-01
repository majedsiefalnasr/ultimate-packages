# Angular UMeterGroup

ID: angular.meter-group

Framework: angular; availability: public

## Authored interpretation

Multiple proportional meter segments with a legend.

## Framework surface

UMeterGroup; inputs value:UMeterItem[]=[], min=0, max=100, orientation="horizontal"|"vertical" (default horizontal), labelPosition="start"|"end" (default end), labelOrientation="horizontal"|"vertical" (default horizontal), plus inherited dt, unstyled, pt and ptOptions. Templates #label, #meter, #icon, #start and #end. The host carries role=meter and the range attributes; aria-valuenow is the rounded sum normalized to 0–100 (clamped, 100 when max equals min), while aria-valuemin/max are the raw inputs; the scales differ for non-default ranges. UMeterItem requires value and has optional label, color and icon. #meter runs for every item; the default segment only for positive values. percentages is the cumulative raw sum. A vertical meter fixes its host height after the first render. No outputs. componentName "metergroup" selects the Aura key metergroup. The style module exports meterGroupStyleModule. Metadata: METER_GROUP_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Binds host/root, labelList, label, labelIcon, labelMarker, labelText, meters and meter pass-through sections.

## Public exports

@ultimate/ng#UMeterGroup
@ultimate/ng#UMeterItem
@ultimate/ng/meter-group#UMeterGroup
@ultimate/ng/meter-group#UMeterItem

## Owned source and evidence

packages/ng/src/meter-group/index.ts
packages/ng/src/meter-group/meter-group.ts
packages/ng/src/meter-group/meter-group-style.ts

```text
packages/ng/src/meter-group/meter-group.ts: export class UMeterGroup
packages/ng/src/meter-group/index.ts: UMeterGroup
packages/ng/src/index.ts: export * from "@ultimate/ng/meter-group";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/meter-group/meter-group.spec.ts: UMeterGroup
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./meter-group":
packages/ng/src/meter-group/meter-group-style.ts: export const meterGroupStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: metergroup
packages/ng/src/meter-group/meter-group.ts: export interface UMeterItem
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Multiple proportional meter segments with a legend. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-feedback/product-run.json",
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
