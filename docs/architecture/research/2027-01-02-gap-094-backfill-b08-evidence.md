# GAP-094 backfill batch B08 evidence (#372)

## Outcome

- **Batch:** B08 (`autocomplete`, `cascade-select`) under parent [#349](https://github.com/majedsiefalnasr/ultimate-packages/issues/349), plan `docs/architecture/research/2027-01-02-gap-094-backfill-plan.md`.
- **Branch / base:** `docs/372-provenance-b08` at `9ad415c3bbf2281a83eb6c1352c827de5569cb59` (matching `origin/docs/349-provenance-backfill`; no upstream tracking of the parent).
- **Status:** Gate 1 reviewed (changes applied), 33 rows over 19 destinations; the two React stylesheets are held for an owner decision.

## Baseline and scope reconciliation (Gate 1)

Baseline before any edit:

- The advisory ratchet (`--base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json`) passed with **261** remaining.
- Strict `node scripts/provenance/validate-provenance.mjs` failed with missing-entry failures only (captured for set comparison).
- The 12 watched packages have the same production/excluded snapshot as the B07 baseline: SHA-256 `2ac918fcd6c67d80c174dfa0cf715edf8c4c6304cc5d1675a2867e90caec0452`.
- Live B08 candidates (directories `autocomplete`, `cascade-select`) match the approved partition: **21** paths (`ng` 6, `react` 6, `vue` 9).
- The three held React stylesheets stay in `known-missing.json`: `input-chips-style.ts` (B05), `input-number-style.ts` (B05), `input-otp-style.ts` (B06).

## Pinned vendor archives verified

All 8 archives verified by `scripts/provenance/fetch-vendor-cache.mjs` against `docs/architecture/checksums.json` (SHA-256): `primeng@21.1.9` (`1e8c92cd663d…`), `primevue@4.5.5` (`f34c320efa3c…`), `primereact@10.9.9` (`9598e1e37096…`), `@primeuix/utils@0.7.2` (`ed1e149a4171…`), `@primeuix/styled@0.7.4` (`d2c73f64b0cd…`), `@primeuix/styles@2.0.3` (`e4f6ef614d24…`), `@primeuix/motion@0.0.10` (`24f98f141735…`), `@primeuix/themes@2.0.3` (`e8989698e5f5…`). Cross-package searches in `@primeuix/utils`, `@primeuix/styled` and `@primeuix/motion` returned `0` hits for `autocomplete`/`cascadeselect`/`cascade-select`.

## Governing historical records

- Design spec `docs/superpowers/specs/2026-09-17-phase-c-batch-1-migration-design.md` at `2a30f841` (identical hits at `13d92bb0`, `7ff034d9`) line 63 lists `AutoComplete` and `CascadeSelect` among the Phase C Batch 1 Form-family components.
- Implementation plan `docs/superpowers/plans/2026-09-17-phase-c-batch-1-migration-implementation.md` at the same commits: line 137 (AutoComplete, `autocomplete/` in all three) and line 140 (CascadeSelect, `cascadeselect/` in all three).

## Lineage

- AutoComplete destinations were added in `7ff034d9` (2026-09-17). CascadeSelect destinations were added in `2a30f841` (2026-09-17).
- Later commits, by destination:
  - `dc41007e` (identifier fix) and `ecdbf793` (GAP-092 formatting and lint repair): `packages/react/src/cascade-select/cascade-select.tsx`.
  - `ecdbf793`: `packages/react/src/autocomplete/autocomplete.tsx`, `packages/ng/src/cascade-select/cascade-select.ts`, `packages/vue/src/autocomplete/AutoComplete.vue`, `packages/vue/src/cascade-select/CascadeSelect.vue`, `CascadeSelectSublist.vue`.
  - `4a478831` (counter declaration order): `packages/ng/src/autocomplete/autocomplete.ts`.
  - `57f93a0a` (style registration): `packages/ng/src/cascade-select/cascade-select.ts`.
  - `f146ea8c` and `145ca818` (GAP-082 typed props): `packages/vue/src/autocomplete/BaseAutoComplete.ts`, `packages/vue/src/cascade-select/BaseCascadeSelect.ts`; `145ca818` also `CascadeSelectSublist.vue`.
  - `000c8942` (style registration): `packages/vue/src/cascade-select/BaseCascadeSelect.ts`.

## Per-file lineage and source comparison

Paths under `packages/primeng/`, `packages/primevue/`, `packages/core/` and `components/lib/` are paths inside the pinned archives.

### Angular (6 destinations)

| Destination                                              | Compared upstream member(s)                                       | Concrete overlap / comparison                                                                                                                                                                                                                                                                                 | Classification                             | Notice |
| -------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------ |
| `packages/ng/src/autocomplete/autocomplete.ts`           | `packages/primeng/src/autocomplete/autocomplete.ts`               | Retains `onInput` timer flow (`clearTimeout`, `minLength`, `delay`), arrow/Enter/Escape handlers, option select emitting `{ originalEvent, value }`, `writeControlValue`, option label resolution, combobox/listbox/option roles. Rewritten on signals; multiple mode, chips, dropdown and templates omitted. | COPY / `adapted`                           | None   |
| `packages/ng/src/autocomplete/autocomplete.ts`           | `packages/primeng/src/types/autocomplete/autocomplete.types.ts`   | `UAutoCompleteCompleteEvent` (`originalEvent`, `query`) and `UAutoCompleteSelectEvent` (`originalEvent`, `value`) follow upstream event interfaces.                                                                                                                                                           | COPY / `adapted`                           | None   |
| `packages/ng/src/autocomplete/autocomplete-style.ts`     | `packages/primeng/src/autocomplete/style/autocompletestyle.ts`    | Retains `classes` keys (`root`, `loader`, `overlay`, `list`, `option`, `emptyMessage`, `pcInputText`) and the `style`/`classes` module shape, renamed to `u-autocomplete*`. Omits PrimeNG `ng-invalid` rules.                                                                                                 | COPY / `adapted`                           | None   |
| `packages/ng/src/autocomplete/autocomplete-style.ts`     | `@primeuix/styles@2.0.3 autocomplete`                             | 30/39 declarations are identical in selector and value after the `u-` to `p-` class rename, including `dt('autocomplete.*')` tokens.                                                                                                                                                                          | COPY / `adapted`                           | None   |
| `packages/ng/src/autocomplete/index.ts`                  | `packages/primeng/src/autocomplete/public_api.ts`                 | Barrel exporting `UAutoComplete` and event types; upstream uses wildcard re-exports, so only component identity is shared.                                                                                                                                                                                    | REFERENCE / `reimplemented-with-reference` | None   |
| `packages/ng/src/cascade-select/cascade-select.ts`       | `packages/primeng/src/cascadeselect/cascadeselect.ts`             | Retains processed-option tree, `activeOptionPath`, group detection (by child count), `onOptionClick` group toggle / leaf select, option label/value/disabled resolution, `optionGroupChildren`, combobox/tree/treeitem roles with `aria-selected`.                                                            | COPY / `adapted`                           | None   |
| `packages/ng/src/cascade-select/cascade-select.ts`       | `packages/primeng/src/types/cascadeselect/cascadeselect.types.ts` | `UCascadeSelectChangeEvent` (`originalEvent`, `value`) follows `CascadeSelectChangeEvent`.                                                                                                                                                                                                                    | COPY / `adapted`                           | None   |
| `packages/ng/src/cascade-select/cascade-select-style.ts` | `packages/primeng/src/cascadeselect/style/cascadeselectstyle.ts`  | Retains `classes` keys (`root`, `label`, `dropdown`, `overlay`, `list`, `option`, `optionContent`, `groupIcon`) and root modifiers, renamed to `u-cascade-select*`. Omits PrimeNG `ng-invalid` rules.                                                                                                         | COPY / `adapted`                           | None   |
| `packages/ng/src/cascade-select/cascade-select-style.ts` | `@primeuix/styles@2.0.3 cascadeselect`                            | 42/72 declarations are identical in selector and value after the class rename, including `dt('cascadeselect.*')` tokens; adds sublist positioning.                                                                                                                                                            | COPY / `adapted`                           | None   |
| `packages/ng/src/cascade-select/index.ts`                | `packages/primeng/src/cascadeselect/public_api.ts`                | Barrel exporting `UCascadeSelect` and its change-event type; upstream uses wildcard re-exports.                                                                                                                                                                                                               | REFERENCE / `reimplemented-with-reference` | None   |

### React (6 destinations)

| Destination                                            | Compared upstream member(s)                         | Concrete overlap / comparison                                                                                                                                                                                                                                   | Classification                             | Notice |
| ------------------------------------------------------ | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------ |
| `packages/react/src/autocomplete/autocomplete.tsx`     | `components/lib/autocomplete/AutoComplete.js`       | Retains input-change timer flow (`clearTimeout`, empty query clears, `minLength`, `delay`), `completeMethod({ originalEvent, query })`, `onSelect({ originalEvent, value })`, combobox/`aria-autocomplete="list"`, keyboard handling. Header names this source. | COPY / `adapted`                           | None   |
| `packages/react/src/autocomplete/autocomplete.tsx`     | `components/lib/autocomplete/AutoCompleteBase.js`   | Retains prop names and `minLength: 1`, `delay: 300` defaults; `emptyMessage`/`showEmptyMessage` defaults differ.                                                                                                                                                | COPY / `adapted`                           | None   |
| `packages/react/src/autocomplete/autocomplete.tsx`     | `components/lib/autocomplete/AutoCompletePanel.js`  | Retains the overlay list of options with an empty-message list item.                                                                                                                                                                                            | COPY / `adapted`                           | None   |
| `packages/react/src/autocomplete/autocomplete.tsx`     | `components/lib/autocomplete/autocomplete.d.ts`     | Event types keep `originalEvent`/`query` and `originalEvent`/`value`.                                                                                                                                                                                           | COPY / `adapted`                           | None   |
| `packages/react/src/autocomplete/index.ts`             | `components/lib/autocomplete/package.json`          | Barrel exporting `UAutoComplete` and types. Upstream defines entry points only; only entry identity is shared.                                                                                                                                                  | REFERENCE / `reimplemented-with-reference` | None   |
| `packages/react/src/cascade-select/cascade-select.tsx` | `components/lib/cascadeselect/CascadeSelect.js`     | Retains selection-path update, option label/value/children resolution, group vs leaf selection, `show`/`hide`, keyboard handling; `onChange` receives the value and `onSelect` receives `{ originalEvent, value }`. Header names this source.                   | COPY / `adapted`                           | None   |
| `packages/react/src/cascade-select/cascade-select.tsx` | `components/lib/cascadeselect/CascadeSelectSub.js`  | Retains recursive sublist rendering with per-option click and group detection.                                                                                                                                                                                  | COPY / `adapted`                           | None   |
| `packages/react/src/cascade-select/cascade-select.tsx` | `components/lib/cascadeselect/CascadeSelectBase.js` | Retains prop names (`options`, `optionLabel`, `optionValue`, `optionGroupChildren`, `placeholder`, `disabled`); the `optionGroupChildren` default differs, and `emptyMessage` and `optionDisabled` are not in upstream.                                         | COPY / `adapted`                           | None   |
| `packages/react/src/cascade-select/cascade-select.tsx` | `components/lib/cascadeselect/cascadeselect.d.ts`   | `UCascadeSelectChangeEvent` follows `CascadeSelectChangeEvent` (`originalEvent`, `value`).                                                                                                                                                                      | COPY / `adapted`                           | None   |
| `packages/react/src/cascade-select/index.ts`           | `components/lib/cascadeselect/package.json`         | Barrel exporting `UCascadeSelect` and types; only entry identity is shared.                                                                                                                                                                                     | REFERENCE / `reimplemented-with-reference` | None   |

### Vue (9 destinations)

| Destination                                                | Compared upstream member(s)                                       | Concrete overlap / comparison                                                                                                                                                                                                                               | Classification                             | Notice |
| ---------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------ |
| `packages/vue/src/autocomplete/AutoComplete.vue`           | `packages/primevue/src/autocomplete/AutoComplete.vue`             | Retains `onInput` timer flow, `complete` payload `{ originalEvent, query }`, disabled `preventDefault`, `event.code` switch, `option-select`, `getOptionLabel`, combobox/listbox/option roles.                                                              | COPY / `adapted`                           | None   |
| `packages/vue/src/autocomplete/BaseAutoComplete.ts`        | `packages/primevue/src/autocomplete/BaseAutoComplete.vue`         | Retains `extends` base-input chain, prop names and `minLength: 1`, `delay: 300`, `appendTo: "body"`, `showEmptyMessage: true` defaults. The `suggestions` default changes from `null` to `[]`; `emptyMessage` is an Ultimate addition.                      | COPY / `adapted`                           | None   |
| `packages/vue/src/autocomplete/BaseAutoComplete.ts`        | `packages/core/src/baseeditableholder/BaseEditableHolder.vue`     | Retains the inherited `disabled` (`type: Boolean, default: false`) prop declaration.                                                                                                                                                                        | COPY / `adapted`                           | None   |
| `packages/vue/src/autocomplete/autocomplete-style.ts`      | `packages/primevue/src/autocomplete/style/AutoCompleteStyle.js`   | Retains `classes` keys (`root`, `pcInputText`, `loader`, `overlay`, `list`, `option`, `emptyMessage`) and state modifiers, renamed to `u-autocomplete*`.                                                                                                    | COPY / `adapted`                           | None   |
| `packages/vue/src/autocomplete/autocomplete-style.ts`      | `@primeuix/styles@2.0.3 autocomplete`                             | 30/39 declarations identical after the class rename, including `dt()` tokens.                                                                                                                                                                               | COPY / `adapted`                           | None   |
| `packages/vue/src/autocomplete/index.ts`                   | `packages/primevue/src/autocomplete/package.json`                 | Barrel exporting `UAutoComplete` and `createBaseAutoComplete`; only entry identity is shared.                                                                                                                                                               | REFERENCE / `reimplemented-with-reference` | None   |
| `packages/vue/src/cascade-select/CascadeSelect.vue`        | `packages/primevue/src/cascadeselect/CascadeSelect.vue`           | Retains `activeOptionPath`, option label/value/disabled resolution, `show`/`hide`, `onOptionClick`, `onKeyDown`, combobox with `aria-haspopup="tree"`.                                                                                                      | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/CascadeSelectSublist.vue` | `packages/primevue/src/cascadeselect/CascadeSelectSub.vue`        | Retains recursive sublist with `treeitem`, `aria-selected` and `aria-expanded` by group/leaf; nested lists use `role="tree"` where upstream uses `role="group"`.                                                                                            | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/BaseCascadeSelect.ts`     | `packages/primevue/src/cascadeselect/BaseCascadeSelect.vue`       | Retains `extends` base-input chain and prop names (`options`, `optionLabel`, `optionValue`, `optionDisabled`, `optionGroupChildren`, `placeholder`, `emptyMessage`, `appendTo: "body"`); `options`, `optionGroupChildren` and `emptyMessage` gain defaults. | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/BaseCascadeSelect.ts`     | `packages/core/src/baseeditableholder/BaseEditableHolder.vue`     | Retains the inherited `disabled` (`type: Boolean, default: false`) prop declaration.                                                                                                                                                                        | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/cascade-select-style.ts`  | `packages/primevue/src/cascadeselect/style/CascadeSelectStyle.js` | Retains `classes` keys (`root`, `label`, `dropdown`, `overlay`, `list`, `option`, `optionContent`, `groupIcon`) renamed to `u-cascade-select*`.                                                                                                             | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/cascade-select-style.ts`  | `@primeuix/styles@2.0.3 cascadeselect`                            | 39/68 declarations identical after the class rename, including `dt()` tokens; adds sublist positioning.                                                                                                                                                     | COPY / `adapted`                           | None   |
| `packages/vue/src/cascade-select/index.ts`                 | `packages/primevue/src/cascadeselect/package.json`                | Barrel exporting `UCascadeSelect` and `createBaseCascadeSelect`; only entry identity is shared.                                                                                                                                                             | REFERENCE / `reimplemented-with-reference` | None   |

## Source-boundary and theme screening (ADR-064)

Style declarations were screened against all 56 PrimeReact 10.9.9 `public/themes/*/theme.css` files, using corresponding selectors, and against the admissible archives.

- **`ng` and `vue` styles:** `dt()` tokens from `@primeuix/styles@2.0.3` and generic layout values. **Negative.**
- **`react` `autocomplete-style.ts` and `cascade-select-style.ts`: held.** See below.

## Held destinations (owner decision required)

Both stay in `known-missing.json`; no manifest row is added. This follows the `toolbar-style.ts` hold (`lara-light-*` combination) under ADR-064 Clarification §3, which holds three or more theme-only declarations on corresponding selectors found in one theme family even when each value alone is generic. That the values also appear in the `@primeuix/themes` primitive palette does not settle it.

- `packages/react/src/autocomplete/autocomplete-style.ts`: `right: 0.75rem`, `background: #ffffff`, `border-radius: 6px` and `background: #f3f4f6` co-occur only in the 8 `lara-light-*` themes.
- `packages/react/src/cascade-select/cascade-select-style.ts`: 8 declarations match `lara-light-indigo` and 7 match all `lara-light-*` themes, including `border: 1px solid #d1d5db`, `color: #6b7280` and `background: #f3f4f6`.
- Also not found in any theme: autocomplete `box-shadow: 0 2px 12px rgba(0,0,0,0.12)` and `max-height: 15rem`.
- For the owner: the lineage comparisons also involve `@primeuix/styles@2.0.3` (`autocomplete`, `cascadeselect`), which supplies class keys and layout that PrimeReact `*Base.js` does not, in addition to `components/lib` `AutoCompleteBase.js` and `CascadeSelectBase.js`.

## Proposed manifest rows (Gate 2)

One row per table row above: 33 rows (`ng` 10, `react` 10, `vue` 13) over 19 destinations. `modificationStatus` and description come from the table: the description is the classification prefix, the comparison text and this record's path. Expected `known-missing.json`: 261 → 242.

## Independent review (Gate 1)

An independent read-only review checked all 21 destinations against the pinned archives, themes and history. Verdict: **CHANGES REQUIRED**. Must-fix: hold the two React stylesheets; correct the React `emptyMessage` default claim, the React style class-key attribution, the ng `isOptionGroup` claim and the ng `input` class key. Should-fix: map later commits to destinations, describe the proposed rows, and correct the React `onSelect`/`onChange`, Vue `emptyMessage`/`suggestions` and Vue sublist role wording. All were applied above. No row was added or reclassified; two rows were removed by the hold. The review confirmed the baseline, governing records, commits, style match counts, `originalPath` values and classifications of the 33 remaining rows.

## Gate 2 result

The 33 rows above were appended as pure insertions (`ng` 10, `react` 10, `vue` 13; 27 `COPY`/`adapted`, 6 `REFERENCE`/`reimplemented-with-reference`) for 6, 4, and 9 destinations (`+60`, `+60`, `+78` lines; `0` deleted lines in each manifest). Existing entries in `ng.json` (297), `react.json` (274), and `vue.json` (400) remain byte-identical prefixes; new totals are 307, 284, and 413. Exactly the 19 covered B08 paths were removed from `known-missing.json`: **261 → 242** (`ng` 66 → 60, `react` 97 → 93, `vue` 98 → 89).

Five held React stylesheets remain listed in `known-missing.json`:

- B05 (`#e24c4c`): `packages/react/src/input-chips/input-chips-style.ts`, `packages/react/src/input-number/input-number-style.ts`
- B06 (`#e24c4c`): `packages/react/src/input-otp/input-otp-style.ts`
- B08 (`lara-light-*` declaration combinations): `packages/react/src/autocomplete/autocomplete-style.ts`, `packages/react/src/cascade-select/cascade-select-style.ts`

## Gate 3 — Local verification

Under Node 24.15.0, after commit `f6d23cc1`:

- Strict `pnpm run provenance:validate` exited 1 as expected, with exactly 242 missing-entry failures (`ng` 60, `react` 93, `vue` 89) and 3 per-package summary lines. Set difference of `known-missing.json` against `origin/docs/349-provenance-backfill`: `before=261`, `after=242`, `removed=19`, `added=0`; the removed set equals the 19 distinct appended `ultimateDestination` values, and every appended row uses the four-field schema.
- Ratchet `pnpm run provenance:validate -- --base-ref origin/docs/349-provenance-backfill --known-missing docs/architecture/provenance/known-missing.json` exited 0 with 242 remaining and `new=0` across all 12 watched packages.
- `git diff --numstat origin/docs/349-provenance-backfill..f6d23cc1` confirmed 0 deleted lines in `ng.json`, `react.json`, and `vue.json` and 19 deletions in `known-missing.json`.
- `pnpm exec prettier --check` on all 5 batch files and `git diff --check origin/docs/349-provenance-backfill..f6d23cc1` passed.
- `pnpm run build` and `pnpm run test:scripts` exited 0 (415 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo).

These are local checks. They do not establish CI results, PR approval, merge, or GAP-094 completion.
