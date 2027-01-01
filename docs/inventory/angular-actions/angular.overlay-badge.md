# Angular UOverlayBadge

ID: angular.overlay-badge

Framework: angular; availability: public

## Authored interpretation

Projects arbitrary content and positions a composed UBadge at its corner; this is not an overlay service.

## Framework surface

value string|number|null; severity secondary|info|success|warn|danger|contrast|null; badgeSize small|large|xlarge|null; badgeDisabled boolean false; all forwarded to UBadge, as are badgeStyle (Record<string, string|number>|null) and badgeStyleClass (string), which stand in for PrimeNG's style and styleClass. pt reaches the host, the root div and the composed badge (pcBadge) through UBind (ADR-088). UBadgeDirective ([uBadge], exportAs uBadge) is also exported: inputs badgeDisabled, badgeSize, severity, value, badgeStyle and badgeStyleClass, plus the inherited pt and unstyled; it creates a real UBadge (u-badge element) inside its host with createComponent, marks the host u-overlaybadge, and forwards pt as pcBadge and unstyled to the badge. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Root @ultimate/ng re-exports this component. No dedicated manifest subpath; root entry only. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS and classes are local, not imported from a shared style entry. Theme identity overlaybadge matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: overlayBadgeStyleModule. Metadata: OVERLAY_BADGE_METADATA.

## Public exports

@ultimate/ng#UOverlayBadge
@ultimate/ng#UBadgeDirective

## Owned source and evidence

packages/ng/src/overlay-badge/index.ts
packages/ng/src/overlay-badge/overlay-badge.ts
packages/ng/src/overlay-badge/badge-directive.ts
packages/ng/src/overlay-badge/overlay-badge-style.ts

```text
packages/ng/src/overlay-badge/index.ts: export { UOverlayBadge }
packages/ng/src/overlay-badge/overlay-badge.ts: export class UOverlayBadge extends UBaseComponent
packages/ng/src/overlay-badge/overlay-badge-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: overlaybadge:
packages/ng/src/overlay-badge/overlay-badge-style.ts: overlayBadgeStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/overlay-badge/overlay-badge.ts: badgeStyleClass = input<string>()
packages/ng/src/overlay-badge/badge-directive.ts: export class UBadgeDirective extends UBaseComponent
```

## Relationships

package.ultimate.ng.overlay-badge → [angular.overlay-badge](angular.overlay-badge.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
angular.badge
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
