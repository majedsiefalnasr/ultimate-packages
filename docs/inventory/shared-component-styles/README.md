# Shared component styles — ticket #146

This is a bounded, source-backed inventory of `@ultimate/uix-styles`: the shared `base` CSS, the shared `StyleType` alias, and all 43 component style modules. It describes current source and package configuration only, makes no framework parity claims and does not assert platform-wide completeness. Source facts were re-read at `f3918c3b79710309009e0d41bd13a1939765031d`; the structured input and generated views account for 46 source files under `packages/uix-styles/src` (test files are outside the inventoried root), 46 named export identities and 45 records. See the [generated index](index.md), [scoped validation](validation.md), and [structured input](../../../scripts/inventory/shared-component-styles.json).

## Package availability and subpath reconciliation

`packages/uix-styles/package.json` declares 45 exports: the root (`"."`) and 44 subpaths. `packages/uix-styles/tsup.config.ts` builds the root and one entry for each directory under `src`. The root and subpath entries reconcile against the current checkout.

The package root re-exports only `base` (the `base` module's `style`) and `StyleType`. No component style is available from the root; each is reachable only through its subpath.

## Style modules

Every style module exports one named string constant, `style`, a `/*css*/` template with no imports or runtime logic. All modules except `checkboxgroup` embed `dt('...')` design-token placeholders (`checkboxgroup` contains only `.u-checkbox-group { display: inline-flex; }`).

- `base` uses `.u-*` selectors only (no `.p-*` selectors) and defines shared disabled, icon, overlay-mask, anchored-overlay and collapsible rules plus `u-animate-*` keyframes.
- Component modules use `.u-<name>*` selectors; 16 component modules also reference shared `.p-*` state or helper selectors (`checkbox`, `dialog`, `floatlabel`, `iconfield`, `iftalabel`, `inputgroup`, `inputnumber`, `inputtext`, `menu`, `paginator`, `radiobutton`, `rating`, `slider`, `table`, `textarea`, `toggleswitch`).
- The `table` module uses the `datatable.*` token namespace, so the module name and token namespace differ in source.
- The `virtualscroller` module defines layout and scrolling selectors (`.u-scroller`, `.u-scroller-content`, `.u-scroller-spacer`, `.u-scroller-loading`, `.u-scroller-inline`, `.u-scroller-horizontal`, `.u-scroller-row`) in addition to the loader selectors (`.u-scroller-loader`, `.u-scroller-loader-mask`, `.u-scroller-loading-icon`).
- The `button` module is the largest (652 lines); shared UIX button CSS is also named by earlier Angular, React and Vue action inventories, while this record owns the style module itself.

## Source observations retained without repair

- `packages/uix-styles/src/scrollpanel/index.ts` references `dt('scrollpanel.barfocus.ring.width')` and `dt('scrollpanel.barfocus.ring.offset')` (missing the dot between `bar` and `focus`, unlike the other three `scrollpanel.bar.focus.ring.*` placeholders).
- No component under `packages/{angular,react,vue}/src` currently emits `p-inputwrapper-focus`, which `iftalabel` and `inputgroup` target.

## Types and runtime

`StyleType` is a type contract (`export type StyleType = string;`) with no runtime value; no module in this package currently imports it. Every `style` constant is a runtime string value. Resolution of the `dt()` placeholders belongs to the styled runtime inventoried in #145 and is kept in the pending ledger because the pilot resolves references within one input.

## Verification and CI

- Regenerate with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/shared-component-styles.json --out docs/inventory/shared-component-styles`.
- Product behavior and snapshot tests were not run, per the documentation-only scope. Test files exist under `packages/uix-styles/test`, but their presence is not a result. No product code was changed.
- The docs-only CI path runs lint and format checks; build, typecheck and product tests are skipped for docs-only changes. No remote CI result is claimed.
- Historical check outcomes remain in [quality evidence](quality-run.json) and [pilot run evidence](pilot-run.json).
