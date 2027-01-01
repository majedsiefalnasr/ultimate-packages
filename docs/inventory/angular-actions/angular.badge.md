# Angular UBadge

ID: angular.badge

Framework: angular; availability: public

## Authored interpretation

Status/count indicator with null-value dot and single-character circle styling.

## Framework surface

badgeSize and deprecated size: small|large|xlarge|null; severity secondary|info|success|warn|danger|contrast|null; value string|number|null; badgeDisabled boolean false. No outputs. UBadge binds pt (root and host sections) through the UBind host directive and provides U_PARENT_INSTANCE (ADR-088). Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/badge. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. CSS imports @ultimate/uix-styles/badge; local badgeStyleModule supplies css/classes. Theme identity badge matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: BadgeClassesParams, badgeStyleModule. BadgeClassesParams describes value/size/badgeSize/severity for local root classes. Metadata: BADGE_METADATA.

## Public exports

@ultimate/ng#UBadge
@ultimate/ng/badge#UBadge

## Owned source and evidence

packages/ng/src/badge/index.ts
packages/ng/src/badge/badge.ts
packages/ng/src/badge/badge-style.ts

```text
packages/ng/src/badge/index.ts: export { UBadge }
packages/ng/src/badge/badge.ts: export class UBadge extends UBaseComponent
packages/ng/src/badge/badge-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     badge,
packages/ng/src/badge/badge-style.ts: BadgeClassesParams
packages/ng/src/badge/badge-style.ts: badgeStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/badge/badge.ts: this.bindDirective.setAttrs(this.ptms(["host", "root"]))
```

## Relationships

package.ultimate.ng.badge → [angular.badge](angular.badge.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-styles.badge (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
