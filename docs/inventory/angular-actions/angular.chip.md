# Angular UChip

ID: angular.chip

Framework: angular; availability: public

## Authored interpretation

Identity/item token with optional image/icon, a removable control and disabled-aware removal; Enter/Backspace invoke removal, the internal visible signal is not an input, and a removed chip hides its host.

## Framework surface

UChip (selector u-chip), a standalone OnPush component extending UBaseComponent, with the UBind host directive and a U_PARENT_INSTANCE provider. Inputs: label, icon, image, alt, disabled and removable (boolean, default false), removeAriaLabel (default the English "Remove") and removeIcon (a font class). Outputs: onRemove(MouseEvent) and onImageError(Event). Projects default content before the built-in parts, and reads an optional <ng-template #removeicon> that replaces the remove glyph. The default glyph is UTimesIcon from ng-core. Pass-through sections host, root, image, icon, label and removeIcon; ngAfterViewChecked sets the host attributes from ptms(host, root). The host carries aria-label from label, data-p=removable while removable, the p-disabled class while disabled, and display: none after removal (the internal visible signal, never an input). Remove is blocked while disabled and the control gets tabindex -1. Inherits dt, unstyled, pt and ptOptions from UBaseComponent: dt and unstyled act on the instance (ADR-085). Observations on the source: Enter/Backspace emit onRemove with the KeyboardEvent although the output is typed MouseEvent; the disabled host takes the class p-disabled, for which neither the shared chip CSS nor the shared base CSS (which defines u-disabled) has a rule, so this component ships no disabled styling for it. The style module's css is the shared @ultimate/uix-styles/chip module (ADR-082, ADR-098) on the Aura chip tokens. componentName chip matches the Aura components registry. chipProps, styleClass and a TimesCircle glyph are not carried (ADR-098). Root @ultimate/ng re-exports this component. Also exposed via @ultimate/ng/chip. Style module exports and class-parameter interfaces are source-only internals, not barrel exports or independent rendered components. Owned source-only declarations: chipStyleModule. Metadata: CHIP_METADATA.

## Public exports

@ultimate/ng#UChip
@ultimate/ng/chip#UChip

## Owned source and evidence

packages/ng/src/chip/index.ts
packages/ng/src/chip/chip.ts
packages/ng/src/chip/chip-style.ts

```text
packages/ng/src/chip/index.ts: export { UChip }
packages/ng/src/chip/chip.ts: export class UChip extends UBaseComponent
packages/ng/src/chip/chip-style.ts: export const
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts:     chip,
packages/ng/src/chip/chip-style.ts: chipStyleModule
.github/workflows/ci.yml: run: pnpm run test
packages/ng/package.json: "test": "ng test --project=ng"
packages/ng/src/chip/chip.ts: hostDirectives: [UBind],
packages/ng/src/chip/chip-style.ts: @ultimate/uix-styles/chip
```

## Relationships

package.ultimate.ng.chip → [angular.chip](angular.chip.md) (reconciled family alias)
package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng-core.icons (pending cross-batch)
package.ultimate.uix-styles.chip (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, local style slots, source-only helpers and behavioral spec exist; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-actions/product-run.json",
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
