# Angular UKeyFilter

ID: angular.key-filter

Framework: angular; availability: public

## Authored interpretation

Filters keypress and pasted characters on an input host.

## Framework surface

UKeyFilter; Selector [uKeyFilter]. pattern:RegExp|UKeyFilterPattern|undefined aliases uKeyFilter; validateOnly:boolean=false has no boolean transform. Exported UKeyFilterPattern is "pint"|"int"|"pnum"|"money"|"num"|"hex"|"email"|"alpha"|"alphanum". Source-only DEFAULT_MASKS and handlers belong here. Keypress checks existingValue+key, bypassing modifiers, control keys, legacy Safari key codes or validateOnly; paste tests the whole text when the regex has a {n} quantifier, otherwise each character. Android filters on input instead of keypress and reverts to the value read on beforeinput. An NG_VALIDATORS provider reports validatePattern when validateOnly and the value fails, and an input change re-runs validation. No outputs, base component or styling integration (ADR-113). No dedicated Aura component key is registered. Consumer availability is the root and matching secondary manifest entry. Metadata: KEY_FILTER_METADATA. Observation: validateOnly bypasses keypress and Android input blocking, but onPaste still filters.

## Public exports

@ultimate/ng#UKeyFilter
@ultimate/ng#UKeyFilterPattern
@ultimate/ng/key-filter#UKeyFilter
@ultimate/ng/key-filter#UKeyFilterPattern

## Owned source and evidence

packages/ng/src/key-filter/index.ts
packages/ng/src/key-filter/key-filter.ts

```text
packages/ng/src/key-filter/key-filter.ts: export class UKeyFilter
packages/ng/src/key-filter/index.ts: UKeyFilter
packages/ng/src/index.ts: export * from "@ultimate/ng/key-filter";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/key-filter/key-filter.spec.ts: UKeyFilter
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./key-filter":
packages/ng/src/key-filter/key-filter.ts: export type UKeyFilterPattern
packages/themes/src/presets/aura/index.ts: components:
```

## Relationships

package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-utils.dom (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Filters keypress and pasted characters on an input host. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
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
