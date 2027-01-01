# React core — ticket #149

This is a bounded, source-backed inventory of `@ultimate/react-core`: the React foundation layer (component base hook and pass-through helpers, global ripple config, confirmation event bus, escape and display-order hooks, focus trap, lifecycle/event/resize/merge-props hooks, icons, motion hook, portal and overlay listener, scroll lock, styling and z-index). It describes current source and package configuration only, makes no framework parity claims and does not assert platform-wide completeness. Source facts were inspected at `f3918c3b79710309009e0d41bd13a1939765031d`; the structured input and generated views account for 41 owned source files under `packages/react-core/src`, 54 named root export identities and 13 records. Supporting files (21) are explicit dispositions. See the [generated index](index.md), [scoped validation](validation.md), and [structured input](../../../scripts/inventory/react-core.json).

## Package availability

The package declares a single `"."` export built by tsup from `src/index.ts`, which star re-exports twelve modules; the inventory tool follows them. There are no subpaths. The barrel record `reactcore.root` owns no export identities and is `internal`. Installed or published package resolution was not exercised.

## Interface summary

- Base and styling: `useComponentBase` returns `{ cx, isUnstyled }` and `createPassThrough` returns `ptm` and `ptmo` for the `pt` prop; `useComponentStyle` registers theme variables, hidden-accessible, shared base, box-model and component CSS on mount into `reactCoreStyleSheet` (SSR-guarded).
- Config: `UltimateConfig`, `UltimateConfigProvider`, `UltimateConfigProviderProps`, `useUltimateConfig` (defaults `ripple` to `false`).
- Hooks: `useMergeProps`, `useMountEffect`, `useUnmountEffect`, `useUpdateEffect`, `usePrevious`, `useEventListener` (returns `[bind, unbind]`), `useResizeListener`.
- Escape and ordering: `ESCAPE_PRIORITIES` (re-exported from `@ultimate/uix-utils/escape`), `useDisplayOrder`, `useGlobalEscapeKey`.
- Overlay: `Portal` (defaults to `document.body`, renders nothing before client mount), `useOverlayListener` (binds document `click` as `"outside"` and window `resize` as `"resize"` only); `FocusTrap` component; `useScrollLock`; `useZIndex` with `Z_INDEX_BUCKETS`; `useMotion`.
- Confirmation: `confirmationEventBus`, `confirmDialog`, `confirmPopup`; no renderer is provided in this package.
- Icons: `USpinnerIcon`, `UTimesIcon`, `UWindowMaximizeIcon`, `UWindowMinimizeIcon`, `UCheckIcon`, `IconProps`, `renderIcon`, `UIconSlotProps`, `UIconSource`.

## Source observations retained without repair

- `useOverlayListener` declares `"orientationchange"` and `"scroll"` in `OverlayListenerMeta["type"]`, but binds only `document` `click` and `window` `resize`.
- `useMotion` depends only on `visible` and `ready`, so changes to `options` do not re-run the effect.
- `usePrevious` calls `useRef<T>()` without an initial value.
- `useUpdateEffect` takes `deps` as a plain array and does not declare exhaustive dependencies.

## Relationships

Cross-scope relationships (`uix-utils` class names, event bus, escape, DOM, scroll lock and z-index from #143/#144, `uix-styled` from #145, `uix-motion` from #147) are recorded in the pending ledger because the pilot resolves references within one input. Prime-related source comments, where present, are neutral references only.

## Verification and CI

- Regenerate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/react-core.json --out docs/inventory/react-core`.
- Product run: `pnpm --filter @ultimate/react-core exec vitest run` passed (**22 test files, 123 tests**). Recorded in [product-run.json](product-run.json).
- The non-docs CI Test step runs root `pnpm run test` (recursively invoking `@ultimate/react-core` vitest run); docs-only changes skip product tests. A separate `ci.yml` step runs `node --test scripts/inventory/*.test.mjs`. No remote CI result is claimed.
- Regeneration and quality outcomes are recorded in [pilot run evidence](pilot-run.json) and [quality evidence](quality-run.json).
