# Angular UProgressBar

ID: angular.progress-bar

Framework: angular; availability: public

## Authored interpretation

Determinate or indeterminate progress indicator.

## Framework surface

UProgressBar; Inputs value:number|null|undefined (no default), showValue:boolean=true, unit:string="%", mode:"determinate"|"indeterminate"="determinate", color:string, valueStyleClass:string, plus pt, ptOptions, unstyled and dt inherited from UBaseComponent. A #content template replaces the label text. The default label text is hidden without a value and at 0; aria-valuenow is set whenever value is set, with min=0/max=100. No outputs. Standalone OnPush component, selector u-progress-bar. CSS comes from @ultimate/uix-styles/progressbar; componentName "progressbar". The style module exports progressBarStyleModule. Metadata: PROGRESS_BAR_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Binds pass-through host/root/value/label sections.

## Public exports

@ultimate/ng#UProgressBar
@ultimate/ng/progress-bar#UProgressBar

## Owned source and evidence

packages/ng/src/progress-bar/index.ts
packages/ng/src/progress-bar/progress-bar.ts
packages/ng/src/progress-bar/progress-bar-style.ts

```text
packages/ng/src/progress-bar/progress-bar.ts: export class UProgressBar
packages/ng/src/progress-bar/index.ts: UProgressBar
packages/ng/src/index.ts: export * from "@ultimate/ng/progress-bar";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/progress-bar/progress-bar.spec.ts: UProgressBar
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./progress-bar":
packages/ng/src/progress-bar/progress-bar-style.ts: export const progressBarStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: progressbar
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.progressbar (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Determinate or indeterminate progress indicator. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
