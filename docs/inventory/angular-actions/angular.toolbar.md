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
