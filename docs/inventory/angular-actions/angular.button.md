# Angular UButton

ID: angular.button

Framework: angular; availability: public

## Authored interpretation

Native action button with loading/disabled gating and icon/label rendering.

## Framework surface

Root @ultimate/ng exports UButton through src/index.ts -> ./button. There is no @ultimate/ng/button manifest subpath. Selector u-button; standalone component extends UBaseComponent. Signal inputs include label, icon, iconPos, loading, disabled, severity, raised, rounded, text, outlined, size and fluid; an unset fluid falls back to an injected U_FLUID_ANCESTOR, loading renders a spinning USpinnerIcon in place of the icon, and the native button carries URipple; outputs onClick, onFocus and onBlur. Private/protected styling helpers belong to this record, not additional products. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Its template binds no pt sections. Root @ultimate/ng re-exports this component. No dedicated manifest subpath; root entry only. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. CSS imports @ultimate/uix-styles/button; local buttonStyleModule supplies css/classes. Theme identity button matches componentName and Aura components registry; dt() resolves those token references via base registration. BUTTON_METADATA associates ng sourcePath with this source; its native-event convention is not absence of Angular outputs. Owned source-only declarations: ButtonClassesParams, buttonStyleModule. ButtonClassesParams describes hasIcon/label/loading/severity/raised/rounded/text/outlined/size/fluid/iconPos for local root/icon class resolution.

## Public exports

@ultimate/ng#UButton

## Owned source and evidence

packages/ng/src/button/index.ts
packages/ng/src/button/button.ts
packages/ng/src/button/button-style.ts

```text
packages/ng/src/button/index.ts: export { UButton }
packages/ng/src/button/button.ts: export class UButton extends UBaseComponent
packages/ng/src/button/button-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     button,
packages/component-metadata/src/records/button.ts: export const BUTTON_METADATA
packages/ng/src/button/button-style.ts: ButtonClassesParams
packages/ng/src/button/button-style.ts: buttonStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.button → [angular.button](angular.button.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-styles.button (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng.ripple (pending cross-batch)
package.ultimate.ng-core.icons (pending cross-batch)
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
