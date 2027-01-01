# Angular UAutoFocus

ID: angular.autofocus

Framework: angular; availability: public

## Authored interpretation

Optionally focuses a host or first focusable descendant after view initialization.

## Framework surface

UAutoFocus; Selector [uAutoFocus]; autofocus:boolean=false aliases uAutoFocus with booleanAttribute. Writes the native autofocus attribute, browser-guards deferred focus, chooses first focusable descendant or host, and sets its internal focused flag. No outputs, forms provider, base component or local style module; deferred timer is not explicitly cancelled on destroy. No dedicated Aura component key is registered. Consumer availability is the root and matching secondary manifest entry. Metadata: AUTO_FOCUS_METADATA. Both checked hooks can schedule focus before the deferred callback sets focused.

## Public exports

@ultimate/ng#UAutoFocus
@ultimate/ng/autofocus#UAutoFocus

## Owned source and evidence

packages/ng/src/autofocus/index.ts
packages/ng/src/autofocus/auto-focus.ts

```text
packages/ng/src/autofocus/auto-focus.ts: export class UAutoFocus
packages/ng/src/autofocus/index.ts: UAutoFocus
packages/ng/src/index.ts: export * from "@ultimate/ng/autofocus";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/autofocus/auto-focus.spec.ts: UAutoFocus
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./autofocus":
packages/themes/src/presets/aura/index.ts: components:
packages/uix-utils/src/dom/index.ts: export
```

## Relationships

package.ultimate.uix-utils.dom (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Optionally focuses a host or first focusable descendant after view initialization. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
