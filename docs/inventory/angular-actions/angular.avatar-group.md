# Angular UAvatarGroup

ID: angular.avatar-group

Framework: angular; availability: public

## Authored interpretation

Projected identity group; overlap is CSS-only with logical, size-specific offsets, and there is no UAvatar import or child-management API.

## Framework surface

No own inputs/outputs; ng-content wrapper, no public child collection. hostDirectives [UBind]; ngAfterViewChecked applies ptms(['host','root']), so pt reaches the host. Inherits dt, unstyled, pt and ptOptions from UBaseComponent (ADR-077, ADR-085); ptOptions has no visible effect until the global pt source exists (ADR-080). Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/avatar-group. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS is the shared @ultimate/uix-styles/avatar module (ADR-082, ADR-087), with logical margin-inline-start offsets from the avatar.group tokens. No matching Aura component registry entry for the group name; the offsets use the avatar namespace tokens. Owned source-only declarations: avatarGroupStyleModule. Metadata: AVATAR_GROUP_METADATA.

## Public exports

@ultimate/ng#UAvatarGroup
@ultimate/ng/avatar-group#UAvatarGroup

## Owned source and evidence

packages/ng/src/avatar-group/index.ts
packages/ng/src/avatar-group/avatar-group.ts
packages/ng/src/avatar-group/avatar-group-style.ts

```text
packages/ng/src/avatar-group/index.ts: export { UAvatarGroup }
packages/ng/src/avatar-group/avatar-group.ts: export class UAvatarGroup extends UBaseComponent
packages/ng/src/avatar-group/avatar-group-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/ng/src/avatar-group/avatar-group-style.ts: avatarGroupStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/avatar-group/avatar-group.ts: hostDirectives: [UBind]
packages/ng/src/avatar-group/avatar-group-style.ts: @ultimate/uix-styles/avatar
```

## Relationships

package.ultimate.ng.avatar-group → [angular.avatar-group](angular.avatar-group.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
angular.avatar
package.ultimate.uix-styles.avatar (pending cross-batch)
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
