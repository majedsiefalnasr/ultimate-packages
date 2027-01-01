# Angular URipple

ID: angular.ripple

Framework: angular; availability: public

## Authored interpretation

Config-gated pointer ripple directive.

## Framework surface

URipple; Selector [uRipple]; no inputs or outputs. Host class u-ripple. Injects UltimateConfig, browser-guards its effect and creates/removes the ink span according to config.ripple() (off by default). Registers Aura ripple variables, the shared base and box-model rules and the @ultimate/uix-styles/ripple CSS through ngCoreStyleSheetFor, and only the hidden-accessible rule when unstyled. Mousedown listener runs outside Angular. Ink span is aria-hidden with role=presentation; animationend and a 401ms fallback remove the active state. Destroy removes the ripple and clears the timer. DOM helpers, listeners and timeout belong to this record; there is no base component. Consumer availability is the root and matching secondary manifest entry. Metadata: RIPPLE_METADATA.

## Public exports

@ultimate/ng#URipple
@ultimate/ng/ripple#URipple

## Owned source and evidence

packages/ng/src/ripple/index.ts
packages/ng/src/ripple/ripple.ts

```text
packages/ng/src/ripple/ripple.ts: export class URipple
packages/ng/src/ripple/index.ts: URipple
packages/ng/src/index.ts: export * from "@ultimate/ng/ripple";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/ripple/ripple.spec.ts: URipple
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./ripple":
packages/themes/src/presets/aura/index.ts: components:
packages/ng-core/src/config/ultimate-config.ts: export class UltimateConfig
packages/uix-utils/src/dom/index.ts: export
```

## Relationships

package.ultimate.ng-core.config (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.uix-styles.ripple (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.uix-styled (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Config-gated pointer ripple directive. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
