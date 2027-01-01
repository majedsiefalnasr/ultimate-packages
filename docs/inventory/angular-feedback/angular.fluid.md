# Angular UFluid

ID: angular.fluid

Framework: angular; availability: public

## Authored interpretation

Marks a projected subtree as a fluid ancestor for participating inputs.

## Framework surface

UFluid; selector u-fluid; standalone OnPush component extending UBaseComponent with UBind host directive, ng-content and root class resolved through fluidStyleModule (u-fluid). Provides U_FLUID_ANCESTOR=true and U_PARENT_INSTANCE=UFluid. Inherits pt, ptOptions, unstyled and per-instance dt; forwards host/root pass-through through UBind. No local CSS rule sets arbitrary descendant width; participating controls apply their own fluid classes. No dedicated Aura component key is registered. Consumer availability is the root and matching secondary manifest entry. Fluid is present in Angular and Vue metadata; PrimeReact has no Fluid. Metadata: FLUID_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables.

## Public exports

@ultimate/ng#UFluid
@ultimate/ng/fluid#UFluid

## Owned source and evidence

packages/ng/src/fluid/index.ts
packages/ng/src/fluid/fluid.ts

```text
packages/ng/src/fluid/fluid.ts: export class UFluid extends UBaseComponent
packages/ng/src/fluid/index.ts: UFluid
packages/ng/src/index.ts: export * from "@ultimate/ng/fluid";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/fluid/fluid.spec.ts: row 2: ambient fluid applies within the wrapper's injection scope
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "./fluid":
packages/themes/src/presets/aura/index.ts: components:
packages/ng-core/src/base-input/fluid-ancestor.token.ts: U_FLUID_ANCESTOR
```

## Relationships

package.ultimate.ng-core.base-input (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Marks a projected subtree as a fluid ancestor for participating inputs. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
