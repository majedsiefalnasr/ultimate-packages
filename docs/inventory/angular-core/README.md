# Angular core — ticket #148

This is a bounded, source-backed inventory of `@ultimate/ng-core`: the Angular foundation layer (base component, model and editable holders, base input, `uBind`, `UltimateConfig`, overlay and focus-trap directives, base icons, confirmation, dialog, terminal and toast services, and the component id generator). It describes current source and package configuration only, makes no framework parity claims and does not assert platform-wide completeness. Source facts were inspected at `f3918c3b79710309009e0d41bd13a1939765031d`; the structured input and generated views account for 42 owned source files under `packages/ng-core/src`, 36 named root export identities and 16 records. Spec files (19) are explicit dispositions. See the [generated index](index.md), [scoped validation](validation.md), and [structured input](../../../scripts/inventory/angular-core.json).

## Package availability

The root `src/index.ts` star-re-exports 15 modules; the inventory tool follows them. `packages/ng-core/package.json` declares `main`, `module` and `types` pointing at `./dist/...` but has **no `exports` map**, so no subpath exports are declared. This is recorded as a source observation and is not repaired. The inventory tool treats the root `.` entry of a package without an `exports` map as the `main`/`module` entry (a tooling tolerance added in `scripts/inventory/pilot.mjs`; no product file was changed). Installed or published package resolution was not exercised.

`basecomponent/style-sheet.ts` exports `NG_CORE_STYLE_KEY_ATTR`, `ngCoreStyleSheetFor` and `ngCoreStyleSheet`. Only `ngCoreStyleSheetFor` is re-exported by the basecomponent barrel; the others are source-only helpers. The barrel record `ngcore.root` owns no export identities and is `internal`.

## Interface summary

- Foundation classes: `UBaseComponent` (abstract directive with `dt`, `unstyled`, `pt` and `ptOptions` inputs, `cx()`, `ptm`/`ptms`/`ptmo`, a `U_PARENT_INSTANCE` host lookup, theme registration through `@ultimate/uix-styled`), `UModelHolder` (`modelValue` signal, `$filled`), `UBaseEditableHolder` (`ControlValueAccessor`, `disabled`), `UBaseInput` (`fluid`, `variant`, `size`, `inputSize` and native constraint inputs; `U_FLUID_ANCESTOR` token).
- Directives: `UBind` (`[uBind]`), `UOverlay` (`[uOverlay]`, `visible`, `appendTo`, `visibleChange`, z-index registration), `UFocusTrap` (`[uFocusTrap]`, `uFocusTrapDisabled`).
- Services: `UltimateConfig` (root, `unstyled` and `ripple` signals), `UConfirmationService`, `UDialogService` with `UDynamicDialogRef`, `UTerminalService`, `UToastService`; `ComponentIdGenerator` is `@Injectable()` without `providedIn`.
- Icons: `UBaseIcon` (abstract; `label`, `spin`), `UCheckIcon`, `UMinusIcon`, `USpinnerIcon`, `UTimesIcon`, `UWindowMaximizeIcon`, `UWindowMinimizeIcon`.
- Types: `UMenuItem`, `UTooltipOptions`, `UConfirmation`, `UDynamicDialogConfig`, `UDynamicDialogOpenRequest`, `UToastMessageOptions`.

## Source observations retained without repair

- `UBaseEditableHolder.writeControlValue` has an empty body in the base class; subclasses are expected to override it.
- `USpinnerIcon` derives its path id from `crypto.randomUUID()`, which requires a runtime providing it.
- No `exports` map in the package manifest (see above).

## Relationships

Cross-scope relationships (`uix-styled` stylesheet and service from #145, `uix-utils` DOM and z-index from #143/#144, theme presets from #151, and the Angular dialog and toast component consumers from #122) are recorded in the pending ledger because the pilot resolves references within one input. Prime-related source comments, where present, are neutral references only.

## Verification and CI

- Regenerate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-core.json --out docs/inventory/angular-core`.
- At the revision above, Node 24.15.0 ran `pnpm --filter @ultimate/ng-core exec ng test --project=ng-core --watch=false` against already-built workspace dependencies. Exit 0; 19 files and 124 tests passed. See [product run](product-run.json). No separate type, browser, publication or remote CI run.
- CI runs inventory tests (`node --test scripts/inventory/*.test.mjs`) and lint/format checks, and conditionally runs build, typecheck and product tests for non-docs changes. No remote run or protection setting was observed.
- Historical check outcomes are in [quality evidence](quality-run.json); regeneration evidence is in [pilot run evidence](pilot-run.json).
