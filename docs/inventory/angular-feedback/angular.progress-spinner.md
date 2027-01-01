# Angular UProgressSpinner

ID: angular.progress-spinner

Framework: angular; availability: public

## Authored interpretation

Indeterminate SVG activity indicator.

## Framework surface

UProgressSpinner; Inputs strokeWidth:string="2", fill:string="none", animationDuration:string="2s", ariaLabel:string|undefined. Role progressbar with aria-busy=true; SVG circle animates continuously. No determinate value or outputs. CSS comes from @ultimate/uix-styles/progressspinner and requests progressspinner.colorOne/Two/Three/Four tokens. pt and ptOptions bind the host, root, spin and circle parts. Standalone OnPush component, selector u-progress-spinner, extends UBaseComponent with inherited dt, unstyled, pt and ptOptions. Owned source-only progressSpinnerStyleModule exports css/classes; it is not barrel-exported and imports its css from @ultimate/uix-styles/progressspinner. componentName "progressspinner" selects the Aura components key progressspinner; base initialization registers theme variables and styles. Consumer availability is the root and matching secondary manifest entry. Metadata: PROGRESS_SPINNER_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables.

## Public exports

@ultimate/ng#UProgressSpinner
@ultimate/ng/progress-spinner#UProgressSpinner

## Owned source and evidence

packages/ng/src/progress-spinner/index.ts
packages/ng/src/progress-spinner/progress-spinner.ts
packages/ng/src/progress-spinner/progress-spinner-style.ts

```text
packages/ng/src/progress-spinner/progress-spinner.ts: export class UProgressSpinner
packages/ng/src/progress-spinner/index.ts: UProgressSpinner
packages/ng/src/index.ts: export * from "@ultimate/ng/progress-spinner";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/progress-spinner/progress-spinner.spec.ts: UProgressSpinner
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./progress-spinner":
packages/ng/src/progress-spinner/progress-spinner-style.ts: export const progressSpinnerStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: progressspinner
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.progressspinner (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Indeterminate SVG activity indicator. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
