# Angular USplitButton

ID: angular.split-button

Framework: angular; availability: public

## Authored interpretation

Default command plus secondary popup commands; imports UButton and UMenu, forwarding popup lifecycle and closing the menu on default click.

## Framework surface

model: UMenuItem[] default []; label/icon/severity strings; iconPos left|right|top|bottom default left; text/outlined/disabled boolean false; size small|large. Outputs onClick(MouseEvent), onShow/onHide(void). Menu ViewChild is private. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled (or the global UltimateConfig.unstyled) makes cx() return no classes and skips theme-variable and component CSS registration, and dt writes a scoped variable block for the instance (ADR-085). Its template binds no pt sections. Root @ultimate/ng re-exports this component. No dedicated manifest subpath; root entry only. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS and classes are local, not imported from a shared style entry. Theme identity splitbutton matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: splitButtonStyleModule. Metadata: SPLIT_BUTTON_METADATA.

## Public exports

@ultimate/ng#USplitButton

## Owned source and evidence

packages/ng/src/split-button/index.ts
packages/ng/src/split-button/split-button.ts
packages/ng/src/split-button/split-button-style.ts

```text
packages/ng/src/split-button/index.ts: export { USplitButton }
packages/ng/src/split-button/split-button.ts: export class USplitButton extends UBaseComponent
packages/ng/src/split-button/split-button-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: splitbutton:
packages/ng/src/split-button/split-button-style.ts: splitButtonStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.split-button → [angular.split-button](angular.split-button.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
angular.button
package.ultimate.ng.menu (pending cross-batch)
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
