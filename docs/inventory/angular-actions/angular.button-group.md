# Angular UButtonGroup

ID: angular.button-group

Framework: angular; availability: public

## Authored interpretation

Content-projecting action group; adjoining borders are CSS composition, not imported child components.

## Framework surface

No own inputs or outputs; projects arbitrary content inside span role=group. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Its template binds no pt sections. Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/button-group. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS and classes are local, not imported from a shared style entry. No matching Aura component registry entry; fixed local layout CSS is not a theme-token relationship. Owned source-only declarations: buttonGroupStyleModule. Metadata: BUTTON_GROUP_METADATA.

## Public exports

@ultimate/ng#UButtonGroup
@ultimate/ng/button-group#UButtonGroup

## Owned source and evidence

packages/ng/src/button-group/index.ts
packages/ng/src/button-group/button-group.ts
packages/ng/src/button-group/button-group-style.ts

```text
packages/ng/src/button-group/index.ts: export { UButtonGroup }
packages/ng/src/button-group/button-group.ts: export class UButtonGroup extends UBaseComponent
packages/ng/src/button-group/button-group-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/ng/src/button-group/button-group-style.ts: buttonGroupStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.button-group → [angular.button-group](angular.button-group.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
angular.button
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, local style slots, source-only helpers and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-actions/product-run.json",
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
