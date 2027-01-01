# Angular UToolbar

ID: angular.toolbar

Framework: angular; availability: public

## Authored interpretation

Toolbar layout with default projected content and named start/center/end TemplateRef composition members.

## Framework surface

ariaLabelledBy string input sets aria-labelledby; host role toolbar. Public startTemplate, centerTemplate, endTemplate?: TemplateRef<void> are ContentChild queries for #start/#center/#end; default content projects independently. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: unstyled drops the root class and per-instance dt writes a scoped variable block (ADR-085). pt reaches the root, start, center and end sections: the host binds ptms(['host','root']) through the UBind host directive, and each region carries [uBind]=ptm(section); U_PARENT_INSTANCE is provided (ADR-089). Regions render only when their template exists; the deprecated left and right aliases, styleClass, getBlockableElement() and PrimeTemplate are not offered (ADR-089). Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/toolbar. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS and classes are local, not imported from a shared style entry. Theme identity toolbar matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: toolbarStyleModule. Metadata: TOOLBAR_METADATA.

## Public exports

@ultimate/ng#UToolbar
@ultimate/ng/toolbar#UToolbar

## Owned source and evidence

packages/ng/src/toolbar/index.ts
packages/ng/src/toolbar/toolbar.ts
packages/ng/src/toolbar/toolbar-style.ts

```text
packages/ng/src/toolbar/index.ts: export { UToolbar }
packages/ng/src/toolbar/toolbar.ts: export class UToolbar extends UBaseComponent
packages/ng/src/toolbar/toolbar-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     toolbar,
packages/ng/src/toolbar/toolbar-style.ts: toolbarStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/toolbar/toolbar.ts: hostDirectives: [UBind],
packages/ng/src/toolbar/toolbar.ts: [uBind]="ptm('start')"
```

## Relationships

package.ultimate.ng.toolbar → [angular.toolbar](angular.toolbar.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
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
