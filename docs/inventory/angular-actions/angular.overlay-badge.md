# Angular UOverlayBadge

ID: angular.overlay-badge

Framework: angular; availability: public

## Authored interpretation

Projects arbitrary content and positions a composed UBadge at its corner; this is not an overlay service.

## Framework surface

value string|number|null; severity secondary|info|success|warn|danger|contrast|null; badgeSize small|large|xlarge|null; badgeDisabled boolean false; all forwarded to UBadge, as are badgeStyle (Record<string, string|number>|null) and badgeStyleClass (string), which stand in for PrimeNG's style and styleClass. pt reaches the host, the root div and the composed badge (pcBadge) through UBind (ADR-088). UBadgeDirective ([uBadge], exportAs uBadge) is also exported: inputs badgeDisabled, badgeSize, severity, value, badgeStyle and badgeStyleClass, plus the inherited pt and unstyled; it creates a real UBadge (u-badge element) inside its host with createComponent, marks the host u-overlaybadge, and forwards pt as pcBadge and unstyled to the badge. Inherits dt: Record<string, unknown>|undefined and unstyled: boolean|undefined from UBaseComponent; these declared inputs are not evidence that unstyled suppresses registration. Root @ultimate/ng re-exports this component. No dedicated manifest subpath; root entry only. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS and classes are local, not imported from a shared style entry. Theme identity overlaybadge matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: overlayBadgeStyleModule. Metadata: OVERLAY_BADGE_METADATA.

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
    "state": "failed",
    "behavior": "Bounded Angular suite aborted during bundle compilation before assertions.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false --include='src/{button,button-group,split-button,avatar,avatar-group,badge,overlay-badge,chip,tag,toolbar}/*.spec.ts'",
    "outcome": "failed",
    "revision": "4ad393323af126b83c46c40a53d34cdadf2070ef",
    "limitations": "Node 24.15.0. Angular compiles broader tsconfig sources despite include filter. Missing workspace dependency artifacts prevent runtime proof; no product repairs attempted. No CI run observed.",
    "output": "Application bundle generation failed. TS2307: Cannot find module '@ultimate/ng-core'; cascading TS2339 cx and TS4112 override diagnostics; exit 1."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking @ultimate/ng test. This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
