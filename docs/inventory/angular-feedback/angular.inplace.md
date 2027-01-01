# Angular UInplace

ID: angular.inplace

Framework: angular; availability: public

## Authored interpretation

Switches projected display content to an editable content template.

## Framework surface

UInplace; Inputs active=false, disabled=false, preventClick=false with booleanAttribute; outputs onActivate/onDeactivate:Event|undefined. Projects [displayContent] when inactive and direct-child #content TemplateRef when active. Exported UInplaceContentContext has closeCallback:(event?:Event)=>void. Public activate(event?:Event) and deactivate(event?:Event) update the linked active signal and emit; external active input changes resynchronize that signal; disabled blocks both. preventClick is checked in click/callback paths, while Enter calls activate directly. Display div role=button tabindex=0 and host aria-live=polite. No separate public display/content component or factory. Standalone OnPush component, selector u-inplace, extends UBaseComponent with inherited dt, unstyled, pt and ptOptions. Owned source-only inplaceStyleModule exports css/classes; it is not barrel-exported and takes its css from @ultimate/uix-styles/inplace. componentName "inplace" selects the Aura components key inplace; base initialization registers theme variables and styles. Consumer availability is the root and matching secondary manifest entry. Its style module imports @ultimate/uix-styles/inplace. Metadata: INPLACE_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Binds host/root, display and content pass-through sections. Observation: disabled does not remove the display tabindex or set aria-disabled.

## Public exports

@ultimate/ng#UInplace
@ultimate/ng#UInplaceContentContext
@ultimate/ng/inplace#UInplace
@ultimate/ng/inplace#UInplaceContentContext

## Owned source and evidence

packages/ng/src/inplace/index.ts
packages/ng/src/inplace/inplace.ts
packages/ng/src/inplace/inplace-style.ts

```text
packages/ng/src/inplace/inplace.ts: export class UInplace
packages/ng/src/inplace/index.ts: UInplace
packages/ng/src/index.ts: export * from "@ultimate/ng/inplace";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/inplace/inplace.spec.ts: UInplace
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./inplace":
packages/ng/src/inplace/inplace-style.ts: export const inplaceStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: inplace
packages/ng/src/inplace/inplace.ts: export interface UInplaceContentContext
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.inplace (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Switches projected display content to an editable content template. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-feedback/product-run.json",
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
