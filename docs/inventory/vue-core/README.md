# Vue core — ticket #150

This is a bounded, source-backed inventory of `@ultimate/vue-core`: the Vue foundation layer (component, editable and input base factories, `createDirective`, escape and display-order mixins, focus-trap directive, icons, motion transition hooks, portal, scroll lock, confirmation, dialog and toast services, styling and z-index). It describes current source and package configuration only, makes no framework parity claims and does not assert platform-wide completeness. Source facts were inspected at `f3918c3b79710309009e0d41bd13a1939765031d`; the structured input and generated views account for 62 source-root files, 58 named root export identities and 13 records. Spec files (25) beside the sources are explicit dispositions; `packages/vue-core/test` lies outside the inventoried roots. See the [generated index](index.md), [scoped validation](validation.md), and [structured input](../../../scripts/inventory/vue-core.json).

## Package availability

The package declares a single `"."` export (types, import and default point at `./dist/index.*`) built by tsup from `src/index.ts`, which star re-exports twelve modules; the inventory tool follows them. There are no subpaths and the manifest sets `sideEffects: true`. The barrel record `vuecore.root` owns no export identities and is `internal`. Installed or published package resolution was not exercised.

## Interface summary

- Bases (Options API): `createBaseComponent` (`cx` method, style registration on mount, `pt`/`ptOptions` props with `ptm`/`ptmi`/`ptmo` and a `$parentInstance` lookup), `createBaseEditableHolder` (`modelValue`, `defaultValue`, `update:modelValue`, `value-change`, `controlled`, `filled`), `createBaseInput(base?)` (forwards an optional `componentName` and `styleModule` to the editable holder; `size`, `fluid`, `variant`, injected `pcFluid`).
- Directives: `createDirective` and `focusTrapDirective` (hidden sentinels, `MutationObserver`, per-element `WeakMap` state).
- Escape and ordering: `createGlobalEscapeKeyMixin`, `createDisplayOrderMixin`, `useDisplayOrder`.
- Overlay and layering: `Portal` (`UPortal`, Teleport, defaults to `body`), `useScrollLock`, `useZIndex` with `Z_INDEX_KEYS`, `createMotionTransitionHooks`.
- Services: `UConfirmationService`, `UDialogService`, `UToastService` plugins with injection keys and event buses; no renderer ships in this package.
- Icons: `SpinnerIcon`, `TimesIcon`, `WindowMaximizeIcon`, `WindowMinimizeIcon`, `CheckIcon`, `MinusIcon`, `IconProps`.
- Configuration: reactive `ultimateConfig.ripple` defaults to false; `setUltimateRipple(enabled)` updates it.
- Styling: `vueCoreStyleSheet` (SSR-guarded) and `registerComponentStyle`.

## Source observations retained without repair

- Service option types (`ConfirmationOptions`, `ToastMessageOptions`) are open index signatures, so their fields are not typed.
- `createDisplayOrderMixin` keeps its `uid` and registration flag in the factory closure, so one mixin instance shared by several component instances shares that state.
- `createMotionTransitionHooks` resolves `done` from the motion promise without a rejection handler.

## Relationships

Cross-scope relationships (`uix-utils` class names, event bus, escape, DOM, scroll lock and z-index from #143/#144, `uix-styled` from #145, `uix-motion` from #147) are recorded in the pending ledger because the pilot resolves references within one input. Prime-related source comments, where present, are neutral references only.

## Verification and CI

- Regenerate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/vue-core.json --out docs/inventory/vue-core`.
- `pnpm --filter @ultimate/vue-core exec vitest run` passed 163 tests in 26 files; `pnpm --filter @ultimate/vue-core typecheck` passed. No product code was changed.
- The docs-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes. The separate Inventory tests CI step also runs on documentation-only changes. No remote CI result is claimed.
- Historical check outcomes remain in [quality evidence](quality-run.json) and [pilot run evidence](pilot-run.json). Current product runs are in [unit-test evidence](product-run.json) and [typecheck evidence](typecheck-run.json).
