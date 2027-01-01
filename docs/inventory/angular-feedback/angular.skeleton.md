# Angular USkeleton

ID: angular.skeleton

Framework: angular; availability: public

## Authored interpretation

Decorative placeholder for loading content.

## Framework surface

USkeleton; Inputs shape:"rectangle"|"circle"="rectangle", animation:"wave"|"none"="wave", borderRadius?:string, size?:string, width:string="100%", height:string="1rem". size overrides both dimensions. Empty template, host aria-hidden=true; no outputs. Standalone OnPush component, selector u-skeleton, extends UBaseComponent with inherited dt:Record<string,unknown>|undefined, unstyled:boolean|undefined, pt and ptOptions; pt host and root sections reach the host, and unstyled also drops the inline sizing. Owned source-only skeletonStyleModule exports css/classes; it is not barrel-exported and takes its css from @ultimate/uix-styles/skeleton. componentName "skeleton" selects the Aura components key skeleton; base initialization registers theme variables and styles. Consumer availability is the root and matching secondary manifest entry. Metadata: SKELETON_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Binds pass-through host/root sections.

## Public exports

@ultimate/ng#USkeleton
@ultimate/ng/skeleton#USkeleton

## Owned source and evidence

packages/ng/src/skeleton/index.ts
packages/ng/src/skeleton/skeleton.ts
packages/ng/src/skeleton/skeleton-style.ts

```text
packages/ng/src/skeleton/skeleton.ts: export class USkeleton
packages/ng/src/skeleton/index.ts: USkeleton
packages/ng/src/index.ts: export * from "@ultimate/ng/skeleton";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/skeleton/skeleton.spec.ts: USkeleton
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./skeleton":
packages/ng/src/skeleton/skeleton-style.ts: export const skeletonStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: skeleton
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.skeleton (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Decorative placeholder for loading content. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
