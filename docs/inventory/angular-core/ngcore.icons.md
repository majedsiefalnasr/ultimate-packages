# Icon primitives

ID: ngcore.icons

Framework: angular; availability: public

## Authored interpretation

Abstract icon base and the check, minus, spinner, times and window maximize and minimize icon components used by composite components.

## Framework surface

See [authored signatures and interpretation](README.md). Root exports UBaseIcon (abstract, with aria-label alias input and spin flag), UCheckIcon, UMinusIcon, USpinnerIcon, UTimesIcon, UWindowMaximizeIcon and UWindowMinimizeIcon with selectors u-check-icon, u-minus-icon, u-spinner-icon, u-times-icon, u-window-maximize-icon and u-window-minimize-icon. The spinner builds a path id with crypto.randomUUID. UCheckIcon and UMinusIcon carry the PrimeNG check and minus path data and are used by UCheckbox. Each icon binds the u-icon-spin class when spin is true. The spinner and both window icons use pathId for clip-path and id; pathId contains url(#...) itself, so the referenced ID does not match the actual clipPath ID.

## Public exports

@ultimate/ng-core#UBaseIcon
@ultimate/ng-core#UCheckIcon
@ultimate/ng-core#UMinusIcon
@ultimate/ng-core#USpinnerIcon
@ultimate/ng-core#UTimesIcon
@ultimate/ng-core#UWindowMaximizeIcon
@ultimate/ng-core#UWindowMinimizeIcon

## Owned source and evidence

packages/ng-core/src/icons/index.ts
packages/ng-core/src/icons/base-icon.ts
packages/ng-core/src/icons/check-icon.ts
packages/ng-core/src/icons/minus-icon.ts
packages/ng-core/src/icons/spinner-icon.ts
packages/ng-core/src/icons/times-icon.ts
packages/ng-core/src/icons/window-maximize-icon.ts
packages/ng-core/src/icons/window-minimize-icon.ts

```text
packages/ng-core/src/icons/base-icon.ts: export abstract class UBaseIcon {
packages/ng-core/src/icons/check-icon.ts: export class UCheckIcon extends UBaseIcon {}
packages/ng-core/src/icons/minus-icon.ts: selector: "u-minus-icon",
packages/ng-core/src/icons/spinner-icon.ts: selector: "u-spinner-icon",
packages/ng-core/src/icons/times-icon.ts: export class UTimesIcon extends UBaseIcon {}
packages/ng-core/src/icons/window-maximize-icon.ts: export class UWindowMaximizeIcon extends UBaseIcon {
packages/ng-core/src/icons/window-minimize-icon.ts: export class UWindowMinimizeIcon extends UBaseIcon {
```

## Relationships

None recorded.

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Icon primitives is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "verified",
    "behavior": "The Angular core spec suite passed once at this source revision.",
    "command": "pnpm --filter @ultimate/ng-core exec ng test --project=ng-core --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0; 19 files and 124 tests passed.",
    "run": "docs/inventory/angular-core/product-run.json",
    "limitations": "Scope is the spec assertions; dependent workspace packages used already-built dist. No browser, publication or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng-core ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
