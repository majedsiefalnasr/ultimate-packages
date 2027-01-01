# Angular UTag

ID: angular.tag

Framework: angular; availability: public

## Authored interpretation

Non-form status/category label with projected content overriding value fallback.

## Framework surface

severity success|secondary|info|warn|danger|contrast; value/icon strings; rounded boolean false; no outputs. Inherits dt: Record<string, unknown>|undefined and unstyled: boolean|undefined from UBaseComponent; these declared inputs are not evidence that unstyled suppresses registration. Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/tag. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Structural CSS is the shared @ultimate/uix-styles/tag module (ADR-082, ADR-108) and reads the Aura tag tokens. A custom icon element marked with the tagIcon attribute is projected before the label; the host, icon and label sections take pt through UBind; severity also accepts warning, which maps to warn (ADR-108). Theme identity tag matches componentName and Aura components registry; dt() resolves those token references via base registration. Owned source-only declarations: tagStyleModule. Metadata: TAG_METADATA.

## Public exports

@ultimate/ng#UTag
@ultimate/ng/tag#UTag

## Owned source and evidence

packages/ng/src/tag/index.ts
packages/ng/src/tag/tag.ts
packages/ng/src/tag/tag-style.ts

```text
packages/ng/src/tag/index.ts: export { UTag }
packages/ng/src/tag/tag.ts: export class UTag extends UBaseComponent
packages/ng/src/tag/tag-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     tag,
packages/ng/src/tag/tag-style.ts: tagStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
```

## Relationships

package.ultimate.ng.tag → [angular.tag](angular.tag.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.tag (pending cross-batch)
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
