# Angular UAvatar

ID: angular.avatar

Framework: angular; availability: public

## Authored interpretation

Person identity rendered as projected content, label, icon or image; a failed image only emits onImageError.

## Framework surface

label/icon/image/ariaLabel string inputs; projected ng-content is shown first, then label, else icon, else image; size normal|large|xlarge default normal; shape square|circle default square; onImageError(Event) output only emits, with no fallback or failed state (ADR-087). hostDirectives [UBind]; ngAfterViewChecked applies ptms(['host','root']), and the label, icon and image elements bind ptm through uBind. Inherits dt, unstyled, pt and ptOptions from UBaseComponent (ADR-077, ADR-085); ptOptions has no visible effect until the global pt source exists (ADR-080). Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/avatar. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS is the shared @ultimate/uix-styles/avatar module (ADR-082, ADR-087); the local avatarStyleModule supplies the class resolvers. Theme identity avatar matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: AvatarClassesParams, avatarStyleModule. AvatarClassesParams describes hasImage/shape/size for the root classes. Metadata: AVATAR_METADATA.

## Public exports

@ultimate/ng#UAvatar
@ultimate/ng/avatar#UAvatar

## Owned source and evidence

packages/ng/src/avatar/index.ts
packages/ng/src/avatar/avatar.ts
packages/ng/src/avatar/avatar-style.ts

```text
packages/ng/src/avatar/index.ts: export { UAvatar }
packages/ng/src/avatar/avatar.ts: export class UAvatar extends UBaseComponent
packages/ng/src/avatar/avatar-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     avatar,
packages/ng/src/avatar/avatar-style.ts: AvatarClassesParams
packages/ng/src/avatar/avatar-style.ts: avatarStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/avatar/avatar.ts: hostDirectives: [UBind]
packages/ng/src/avatar/avatar-style.ts: @ultimate/uix-styles/avatar
```

## Relationships

package.ultimate.ng.avatar → [angular.avatar](angular.avatar.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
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
